"""Narrator voice-over for the storyboard: storyboard/audio/voice/*.mp3 + manifest.json.

Engine: Kokoro-82M (Apache-2.0) through kokoro-onnx, phonemised with misaki's British
lexicon (gold + silver dictionaries, the G2P Kokoro was trained with) and espeak-ng as the
fallback for words misaki does not know. spaCy is not needed: a small tokenizer and tagger
below stand in for it. Names of the story are given by hand in LEXICON.

Idempotent: each clip's hash covers its phonemes, pauses, voice, speed and encoding, so only
clips whose text (or pronunciation) changed are made again. Clips that no longer exist in
the story are deleted.

    <venv python> tools/voice.py                 # make what is missing or changed
    <venv python> tools/voice.py --only birth-0  # one clip (or a prefix: --only side-)
    <venv python> tools/voice.py --force         # remake everything
    <venv python> tools/voice.py --show birth-0  # print text and phonemes, make nothing
    <venv python> tools/voice.py --check         # quality pass over the made clips

Needs (outside the repo, see the README section): kokoro-onnx, misaki (no extras), num2words,
addict, the model files kokoro-v1.0.onnx + voices-v1.0.bin, node and ffmpeg on PATH.
"""
import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import types
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "storyboard" / "src"
OUT = ROOT / "storyboard" / "audio" / "voice"
MODELS = Path(os.environ.get("KOKORO_DIR", r"C:\Users\LQ\Tools\tts\kokoro"))

VOICE = "bf_emma"
SPEED = 0.92
LANG = "en-gb"
SR = 24000
BITRATE = "40k"
LUFS = -18
PAUSE_HEAD, PAUSE_PARA, PAUSE_SRC = 0.55, 0.75, 0.35
EDGE = 0.15  # silence kept at each end
RECIPE = "v1"  # bump to force every clip to be remade

OPENING = ("Here begins the tale of Zahir-ud-din Muhammad, called Babur, the Tiger. He was born in the town of "
           "Andijan, in the valley of Fergana, on the sixth day of Muharram in the year 888 of the Hijra: the "
           "fourteenth of February, 1483. Through his father he was the fifth in descent from Timur. Through his "
           "mother he came of the line of Genghis Khan. He was heir to a small kingdom in a world of quarrelling "
           "cousins, at the edge of great empires. From this valley he would lose a kingdom, win another beyond "
           "the Hindu Kush, and at last found a dynasty in Hindustan that would endure for three hundred years.")

# ---------------------------------------------------------------- pronunciation
# Phonemes in misaki's British notation, written with ordinary IPA diphthongs (converted below):
# eɪ aɪ aʊ ɔɪ əʊ dʒ tʃ. Stress marks go before the stressed vowel. Anglicised museum-guide
# readings, not native ones. A possessive 's or ' is added automatically.
LEXICON = {
    # the emperors and their families
    "Babur": "bˈɑːbɜː", "Baburnama": "bˌɑːbɜːnˈɑːmə", "Humayun": "hʊmˈɑːjuːn", "Akbar": "ˈakbɑː",
    "Akbarnama": "ˌakbɑːnˈɑːmə", "Jahangir": "dʒəhˈɑːŋɡɪə", "Jahan": "dʒəhˈɑːn", "Aurangzeb": "ˈɔːɹəŋzɛb",
    "Alamgir": "ˈɑːləmɡˌɪə", "Mumtaz": "mʊmtˈɑːz", "Mahal": "məhˈɑːl", "Nur": "nˈʊə", "Mehr-un-Nisa": "mˌeɪəɹʊnnɪsˈɑː",
    "Arjumand": "ˈɑːdʒʊmˌand", "Khurram": "kʊɹˈʌm", "Khusrau": "kʊsɹˈaʊ", "Salim": "səlˈiːm",
    "Dara": "dˈɑːɹə", "Shikoh": "ʃɪkˈəʊ", "Shuja": "ʃˈuːdʒɑː", "Murad": "mʊɹˈɑːd", "Bakhsh": "bˈakʃ",
    "Hindal": "hˈɪndɑːl", "Kamran": "kɑːmɹˈɑːn", "Askari": "əskˈɑːɹi", "Khanzada": "kˌɑːnzˈɑːdə",
    "Gulbadan": "ɡˈʊlbədˌʌn", "Hamida": "həmˈiːdə", "Banu": "bˈɑːnuː", "Bega": "bˈeɪɡə", "Begum": "bˈeɪɡəm",
    "Maham": "mˈɑːhəm", "Anga": "ˈʌŋɡə", "Adham": "ˈʌdəm", "Maryam": "mˈaɹjəm", "Makani": "məkˈɑːni",
    "Zahir-ud-din": "zəhˌɪəɹʊddˈiːn", "Muhammad": "mʊhˈaməd", "Umar": "ˈʊmɑː", "Shaikh": "ʃˈeɪk", "Mirza": "mˈɜːzə",
    "Qutlugh": "kˈʊtlʊɡ", "Nigar": "nɪɡˈɑː", "Khanum": "kˈɑːnʊm", "Yunus": "jˈuːnʊs", "Aisan": "ˈaɪsɑːn",
    "Daulat": "dˈaʊlət", "Ulugh": "ˈʊlʊɡ", "Ahmad": "ˈɑːməd", "Mahmud": "mɑːmˈuːd", "Sultan": "sˈʊltɑːn",
    "Padshah": "pˈɑːdʃɑː", "Shah": "ʃˈɑː", "Khan": "kˈɑːn", "Beg": "bˈeɪɡ", "Bibi": "bˈiːbi", "Chand": "tʃˈɑːnd",
    "Shahjahanabad": "ʃˌɑːdʒəhˌɑːnəbˈɑːd", "Farrukhsiyar": "fˌaɹʊksɪjˈɑː", "Bahadur": "bəhˈɑːdʊə", "Zafar": "zˈafə",
    "Timur": "tɪmˈʊə", "Timurid": "tɪmˈʊəɹɪd", "Timurids": "tɪmˈʊəɹɪdz", "Genghis": "dʒˈɛŋɡɪs",
    "Chagatai": "tʃˌaɡətˈaɪ", "Sahib-i-Qiran": "sˌɑːɪbɪkiːɹˈɑːn", "Mughal": "mˈuːɡəl", "Mughals": "mˈuːɡəlz",
    "Moghul": "mˈəʊɡʊl", "Moghulistan": "mˌəʊɡʊlɪstˈɑːn", "Mughal-e-Azam": "mˌuːɡəlɪˈɑːzəm",
    # rivals, nobles, allies
    "Husayn": "hʊsˈeɪn", "Bayqara": "bˈaɪkɑːɹə", "Shaybani": "ʃˌaɪbˈɑːni", "Lodi": "lˈəʊdi", "Bahlul": "bəhlˈuːl",
    "Ibrahim": "ˈɪbɹəhiːm", "Sikandar": "sɪkˈʌndə", "Sher": "ʃˈɛə", "Sur": "sˈʊə", "Farid": "fəɹˈiːd",
    "Bairam": "bˈaɪɹəm", "Hemu": "hˈeɪmuː", "Rana": "ɹˈɑːnə", "Sanga": "sˈʌŋɡə", "Pratap": "pɹətˈɑːp",
    "Maharana": "mˌɑːhəɹˈɑːnə", "Rajput": "ɹˈɑːdʒpʊt", "Rajputs": "ɹˈɑːdʒpʊts", "Jaimal": "dʒˈaɪməl",
    "Bharmal": "bˈɑːməl", "Todar": "tˈəʊdə", "Mal": "mˈʌl", "Birbal": "bˈiəbəl", "Abu'l": "ɐbˈʊl", "Fazl": "fˈazl",
    "Badauni": "bədˈaʊni", "Mahabat": "məhˈɑːbət", "Asaf": "ˈɑːsəf", "Itimad-ud-Daula": "ɪtˌɪmɑːdʊddˈaʊlə",
    "Shivaji": "ʃɪvˈɑːdʒi", "Sambhaji": "sˈʌmbɑːdʒi", "Rajaram": "ɹˈɑːdʒɑːɹˌʌm", "Tarabai": "tˈɑːɹɑːbˌaɪ",
    "Shahu": "ʃˈɑːhuː", "Bhonsle": "bˈəʊnsleɪ", "Chhatrapati": "tʃˌʌtɹəpˈʌti", "Peshwa": "pˈeɪʃwə",
    "Peshwas": "pˈeɪʃwəz", "Baji": "bˈɑːdʒi", "Rao": "ɹˈaʊ", "Shaista": "ʃˈaɪstə", "Jaswant": "dʒˈʌswənt",
    "Singh": "sˈɪŋ", "Durgadas": "dˌʊəɡɑːdˈɑːs", "Rathore": "ɹətˈɔː", "Gobind": "ɡˈəʊbɪnd", "Tegh": "tˈeɪɡ",
    "Arjan": "ˈɑːdʒən", "Guru": "ɡˈʊɹuː", "Gurus": "ɡˈʊɹuːz", "Lachit": "lˈɑːtʃɪt", "Borphukan": "bˈɔːpʊkən",
    "Nadir": "nˈɑːdɪə", "Durrani": "dʊɹˈɑːni", "Nizam-ul-Mulk": "nɪzˌɑːmʊlmˈʊlk", "Siraj-ud-Daula": "sɪɹˌɑːdʒʊddˈaʊlə",
    "Jafar": "dʒˈafə", "Nawab": "nəwˈɑːb", "Tahmasp": "tɑːmˈɑːsp", "Ismail": "ˈɪsmɑːiːl", "Abbas": "əbˈɑːs",
    "Ustad": "ʊstˈɑːd", "Quli": "kˈʊli", "Lahauri": "ləhˈɔːɹi", "Mirak": "mˈiːɹak", "Ghiyas": "ɡiːjˈɑːs",
    "Amanat": "əmˈɑːnət", "Bihzad": "bɪhzˈɑːd", "Jami": "dʒˈɑːmi", "Ali": "ˈɑːli", "Ali-Shir": "ˌɑːliʃˈɪə",
    "Nava'i": "nəvˈɑːi", "Daud": "dɑːˈuːd", "Karrani": "kəɹˈɑːni", "Afzal": "ˈʌfzəl", "Sayyid": "sˈaɪjɪd",
    "Moinuddin": "mˌɔɪnʊdˈiːn", "Chishti": "tʃˈɪʃti", "Nizamuddin": "nɪzˌɑːmʊdˈiːn", "Auliya": "ˈɔːlɪjɑː",
    "Medini": "mˈeɪdɪni", "Rai": "ɹˈaɪ", "Raimal": "ɹˈaɪməl", "Kumbha": "kˈʊmbə", "Begada": "bˈeɪɡədə",
    "Gawan": "ɡəwˈɑːn", "Mustafa": "mˈʊstəfɑː", "Hasan": "hˈasən", "Adil": "ˈɑːdɪl", "Ranjit": "ɹˈʌndʒɪt",
    "Rabindranath": "ɹəbˈɪndɹənˌɑːt", "Tagore": "təɡˈɔː", "Nizam": "nɪzˈɑːm", "Mansur": "mənsˈʊə",
    "Acquaviva": "ˌakwəvˈiːvə", "Monserrate": "mˌɒnsəɹˈɑːteɪ", "Anquetil-Duperron": "ˌɒŋkətˈiːl djˌuːpəɹˈɒn",
    "Tavernier": "tavˈɛːnɪeɪ", "Bernier": "bˈɛːnɪeɪ", "Rodolfo": "ɹədˈɒlfəʊ", "Anarkali": "ˌʌnɑːkˈɑːli",
    "Sisodia": "sɪsˈəʊdiə", "Vikramaditya": "vˌɪkɹəmˈɑːdɪtjə", "Hamzanama": "hˌʌmzənˈɑːmə",
    "Razmnama": "ɹˌʌzmnˈɑːmə", "Zafarnama": "zˌafənˈɑːmə", "Ain-i-Akbari": "ˌaɪnɪəkbˈɑːɹi",
    "Tuzuk-i-Jahangiri": "tˌuːzʊkɪdʒəhˈɑːŋɡiːɹi", "Majma-ul-Bahrain": "mˌʌdʒmɑːʊlbɑːɹˈeɪn",
    "Sirr-i-Akbar": "sˌɪɹɪˈakbɑː", "Kul-i-Malik": "kˌʊlɪmˈalɪk", "Koh-i-Noor": "kˌəʊɪnˈʊə",
    # places
    "Fergana": "fɜːɡˈɑːnə", "Andijan": "ˌandɪdʒˈɑːn", "Akhsi": "ˈaksiː", "Samarkand": "sˌamɑːkˈand",
    "Dikh-kat": "dˈɪkkˌat", "Bukhara": "bʊkˈɑːɹə", "Hisar": "hɪsˈɑː", "Herat": "hɛɹˈɑːt", "Kabul": "kˈɑːbʊl",
    "Badakhshan": "bədˌakʃˈɑːn", "Balkh": "bˈalk", "Merv": "mˈɛːv", "Qazvin": "kazvˈiːn", "Bajaur": "bədʒˈaʊə",
    "Bhera": "bˈeɪɹə", "Kandahar": "kˌandəhˈɑː", "Panipat": "pˈɑːnɪpˌʌt", "Khanwa": "kˈɑːnwə",
    "Chanderi": "tʃˈʌndɛɹi", "Ghaghra": "ɡˈʌɡɹə", "Chausa": "tʃˈaʊsə", "Kannauj": "kənˈaʊdʒ",
    "Umerkot": "ˈʊməkˌəʊt", "Sasaram": "sˈʌsɑːɹˌʌm", "Rohtas": "ɹˈəʊtɑːs", "Kalinjar": "kˈalɪndʒə",
    "Jhelum": "dʒˈeɪləm", "Purana": "pʊɹˈɑːnə", "Qila": "kˈɪlə", "Kalanaur": "kˌalənˈaʊə",
    "Chittor": "tʃɪtˈɔː", "Ranthambore": "ɹˌʌntʌmbˈɔː", "Haldighati": "hˌʌldiːɡˈɑːti", "Mewar": "meɪwˈɑː",
    "Mewati": "meɪwˈɑːti", "Marwar": "mˈɑːwɑː", "Amber": "ˈɑːmə", "Ajmer": "ədʒmˈɪə", "Fatehpur": "fˈatɪpʊə",
    "Sikri": "sˈiːkɹi", "Ibadat": "ɪbˈɑːdət", "Khana": "kˈɑːnə", "Buland": "bʊlˈʌnd", "Darwaza": "dəɹwˈɑːzə",
    "Sikandra": "sɪkˈʌndɹə", "Mathura": "mˈʌtʊɹə", "Gwalior": "ɡwˈɑːliɔː", "Malwa": "mˈɑːlwə", "Mandu": "mˈʌnduː",
    "Champaner": "tʃˈʌmpənˌɪə", "Pavagadh": "pˈɑːvəɡʌd", "Ahmedabad": "ˈɑːmədəbˌɑːd", "Gujarat": "ɡˌʊdʒəɹˈɑːt",
    "Ahmadnagar": "ˈɑːmədnˌʌɡə", "Asirgarh": "əsˈɪəɡɑː", "Burhanpur": "bˈʊəhənpʊə", "Daulatabad": "dˌaʊlətəbˈɑːd",
    "Khuldabad": "kˌʊldəbˈɑːd", "Bijapur": "bˈiːdʒəpʊə", "Golconda": "ɡɒlkˈɒndə", "Jinji": "dʒˈɪndʒi",
    "Raigad": "ɹˈaɪɡʌd", "Pratapgad": "pɹətˈɑːpɡʌd", "Purandar": "pʊɹˈʌndə", "Sangameshwar": "sˌʌŋɡəmˈeɪʃwə",
    "Tulapur": "tˈʊlɑːpʊə", "Pune": "pˈuːnə", "Surat": "sˈʊəɹət", "Agra": "ˈɑːɡɹə", "Yamuna": "jˈʌmʊnə",
    "Makrana": "məkɹˈɑːnə", "Jaunpur": "dʒˈaʊnpʊə", "Awadh": "ˈʌvəd", "Bihar": "bɪhˈɑː", "Benares": "bɪnˈɑːɹɪs",
    "Rajmahal": "ɹˈɑːdʒməhˌɑːl", "Gaur": "ɡˈaʊə", "Ahom": "ˈɑːhɒm", "Ahoms": "ˈɑːhɒmz", "Saraighat": "sˈaɹaɪɡˌɑːt",
    "Arakan": "ˈaɹəkan", "Samugarh": "sˈʌmʊɡʌɹ", "Dharmat": "dˈʌɹmət", "Deorai": "dˈeɪəɹaɪ", "Khajwa": "kˈʌdʒwə",
    "Anandpur": "ənˈʌndpʊə", "Chamkaur": "tʃˈʌmkaʊə", "Sirhind": "sɜːhˈɪnd", "Goindval": "ɡˈɔɪndvˌɑːl",
    "Harmandir": "hˌʌɹmʌndˈɪə", "Sahib": "sˈɑːɪb", "Khalsa": "kˈalsə", "Karnal": "kˈɑːnəl", "Buxar": "bˈʌksə",
    "Plassey": "plˈasi", "Allahabad": "ˈaləhəbˌad", "Kheda": "kˈeɪdə", "Sar-i-Pul": "sˌɑːɹɪpˈʊl",
    "Bagh-e-Wafa": "bˌɑːɡɪwˈafɑː", "Bagh-e-Babur": "bˌɑːɡɪbˈɑːbɜː", "Bagh": "bˈɑːɡ", "Jalalabad": "dʒəlˈɑːləbˌɑːd",
    "Oxus": "ˈɒksəs", "Syr": "sˈɪə", "Darya": "dˈɑːɹjɑː", "Hindustan": "hˌɪndʊstˈɑːn", "Kush": "kˈʊʃ",
    "Shalimar": "ʃˈalɪmɑː", "Hampi": "hˈʌmpi", "Vijayanagara": "vˌɪdʒəjənˈʌɡəɹə", "Bahmani": "bɑːmˈɑːni",
    "Ujjain": "ˈuːdʒeɪn", "Orissa": "ɒɹˈɪsə", "Brahmaputra": "bɹˌɑːməpˈuːtɹə", "Rangoon": "ɹaŋɡˈuːn",
    "Delhi": "dˈɛli", "Lahore": "ləhˈɔː", "Thatta": "tˈʌtə", "Gakkhar": "ɡˈʌkə", "Yusufzai": "jˈuːsʊfzˌaɪ",
    "Arghun": "ˈɑːɡʊn", "Turkman": "tˈɜːkmən", "Mamluks": "mˈamluːks", "Hijra": "hˈɪdʒ ɹə", "Muharram": "muːhˈaɹəm",
    # things
    "charbagh": "tʃˈɑːbɑːɡ", "pietra": "pjˈɛtɹə", "dura": "dˈʊəɹə", "sarai": "səɹˈaɪ", "sarais": "səɹˈaɪz",
    "rupiya": "ɹuːpˈiːjə", "mohurs": "mˈəʊhəz", "bhishti": "bˈɪʃti", "tulughma": "tʊlˈʊɡmə", "jizya": "dʒˈɪzjə",
    "mansab": "mˈʌnsəb", "mansabdar": "mˈʌnsəbdˌɑː", "Mahabharata": "məhˌɑːbˈɑːɹətə", "Upanishads": "uːpˈanɪʃˌadz",
    "Vedanta": "vɪdˈɑːntə", "Qur'an": "kɔːɹˈɑːn", "Qur'anic": "kɔːɹˈanɪk", "Qadiri": "kˈɑːdɪɹi", "Qutb": "kˈʊtb",
    "Aurangabad": "ɔːɹˈʌŋɡəbˌɑːd", "Badshahi": "bɑːdʃˈɑːhi", "Dilras": "dˈɪlɹɑːs", "Maqbara": "mˈʌkbəɹə",
    "Mehtab": "mˈeɪtɑːb", "Panch": "pˈʌntʃ", "Jama": "dʒˈʌmɑː", "Itimad-ud-Daulah": "ɪtˌɪmɑːdʊddˈaʊlə",
    "Itmad-ud-Daulah": "ɪtˌmɑːdʊddˈaʊlə", "Ata-ullah": "ˌʌtɑːʊlˈɑː", "Hanspat": "hˈʌnspʌt", "Abul": "ɐbˈʊl",
    "Alam": "ˈɑːləm", "Amar": "ˈʌmə", "Azam": "ˈɑːzəm", "Fidai": "fɪdˈɑːi", "Koka": "kˈəʊkə", "Jumla": "dʒˈʊmlə",
    "Shakar": "ʃˈʌkə", "Sulaiman": "sˌʊleɪmˈɑːn", "jauhar": "dʒˈaʊhə", "jharokha": "dʒəɹˈəʊkə",
    "parchin": "pˈɑːtʃɪn", "kari": "kˈɑːɹi", "gaz": "ɡˈʌz", "sulh-i-kul": "sˌʊlhɪkˈʊl", "charbaghs": "tʃˈɑːbɑːɡz",
    "Jean-Baptiste": "ʒˌɒnbaptˈiːst", "rallied": "ɹˈalɪd", "Schopenhauer": "ʃˈəʊpənhˌaʊə",
    "Sufi": "sˈuːfi", "Sufis": "sˈuːfiz", "Shia": "ʃˈiːə", "Sunni": "sˈʊni", "Safavid": "sˈafəvɪd",
}
# Spelled-out readings for things a tokenizer cannot see
TEXT_FIX = [
    (r"\bA\. S\. Beveridge", "{ˈeɪ ˈɛs} Beveridge"),
    (r"\btr\.", "translated by"),
    (r"(\d) km\b", r"\1 kilometres"),
    (r"\b[Ss]ulh-i[ -]kul\b", "sulh-i-kul"),
    (r"\b([A-Z][a-z]+) II\b", r"\1 the Second"),
    (r"\b([A-Z][a-z]+) III\b", r"\1 the Third"),
    (r"\b(Shah|Rao|Ismail) I\b", r"\1 the First"),
]
# Homographs the stand-in tagger would get wrong: word -> function(prev, next) -> misaki tag
HOMOGRAPHS = {
    "read": lambda p, n: None if (p or "").lower() in ("to", "not", "could", "would", "can", "or") else "VBD",
    "rebels": lambda p, n: "VERB" if p == "son" else None,
    "records": lambda p, n: "VERB" if p and (p[0].isupper() or p[0] == "{") else None,
    "estimates": lambda p, n: "NOUN", "estimate": lambda p, n: "NOUN",
    "inlay": lambda p, n: "NOUN", "intrigue": lambda p, n: "NOUN",
    "used": lambda p, n: "VBD" if n == "to" else None,
}
IPA2M = [("eɪ", "A"), ("aɪ", "I"), ("aʊ", "W"), ("ɔɪ", "Y"), ("əʊ", "Q"), ("dʒ", "ʤ"), ("tʃ", "ʧ"),
         ("ɐ", "ə"), ("ɛə", "ɛː"), ("iə", "ɪə"), ("e", "ɛ"), ("ɪe", "ɪɛ")]


def to_misaki(ipa):
    for a, b in IPA2M:
        ipa = ipa.replace(a, b)
    return ipa


def possessive(ps):
    return ps + ("s" if ps[-1] in "ptkfθ" else "ɪz" if ps[-1] in "szʃʒʧʤ" else "z")


# ---------------------------------------------------------------- numbers
MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December"


def _n2w(n, **kw):
    from num2words import num2words
    return num2words(n, **kw).replace(",", "")


def year_words(y):
    y = int(y)
    if 2000 <= y < 2010:
        return _n2w(y)
    return _n2w(y, to="year").replace("-", " ")


def normalise(text):
    text = text.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    for pat, rep in TEXT_FIX:
        text = re.sub(pat, rep, text)
    text = re.sub(r"\s+–\s+", ", ", text)
    # year ranges: 1572–73, 1483–1494
    def rng(m):
        a, b = m.group(1), m.group(2)
        b = a[:4 - len(b)] + b
        return f"{year_words(a)} to {year_words(b)}"
    text = re.sub(r"\b(1\d{3})–(\d{2,4})\b", rng, text)
    text = text.replace("–", " to ")
    text = re.sub(rf"\b(\d{{1,2}}) ({MONTHS})( 1\d{{3}}\b)?", lambda m: f"the {_n2w(int(m.group(1)), to='ordinal')} of "
                  f"{m.group(2)}" + ("," + m.group(3) if m.group(3) else ""), text)
    text = re.sub(r"\b(1\d{3})s\b", lambda m: re.sub(r"y$", "ie", year_words(m.group(1))) + "s", text)
    text = re.sub(r"(?<![\d,])(1\d{3})(?![\d,]*\d)", lambda m: year_words(m.group(1)), text)
    text = re.sub(r"\b(\d{1,2})(st|nd|rd|th)\b", lambda m: _n2w(int(m.group(1)), to="ordinal"), text)
    text = re.sub(r"\d{1,3}(?:,\d{3})+|\d+", lambda m: _n2w(int(m.group(0).replace(",", ""))), text)
    return text


# ---------------------------------------------------------------- G2P
def _misaki():
    """misaki.en without spaCy (its compiled parts are blocked on this PC and not needed)."""
    if "spacy" not in sys.modules:
        stub = types.ModuleType("spacy")
        stub.util = types.SimpleNamespace(is_package=lambda name: True)
        sys.modules["spacy"] = stub
    from misaki import en
    from misaki.espeak import EspeakFallback
    return en, EspeakFallback


DT = {"a", "an", "the"}
IN = set("of in on at by from with into for about after before over under through between across against among "
         "during since until within without towards toward near beyond upon onto off like than as".split())
PRP = set("i he she it they we you him them us me".split())
CC = {"and", "or", "but", "nor", "yet", "so"}
PUNCT_TAG = {".": ".", "!": ".", "?": ".", ",": ",", ";": ":", ":": ":", "—": ":", "…": ":", "(": "-LRB-",
             ")": "-RRB-"}
TOKEN = re.compile(r"\{[^}]*\}|[A-Za-z][A-Za-z']*|[.,;:!?…—()\"]")


class G2P:
    def __init__(self):
        en, EspeakFallback = _misaki()
        self.en = en
        g2p = en.G2P.__new__(en.G2P)
        g2p.version, g2p.british, g2p.unk = None, True, "❓"
        g2p.lexicon = en.Lexicon(True)
        g2p.fallback = EspeakFallback(british=True)
        g2p.tokenize = self.tokenize
        self.g2p = g2p
        self.lex = {k: to_misaki(v) for k, v in LEXICON.items()}
        self.lex.update({k[0].upper() + k[1:]: v for k, v in self.lex.items() if k[0].islower()})
        vocab = set(en.GB_VOCAB) | {"ɐ", " "}
        for k, v in self.lex.items():
            bad = set(v) - vocab
            assert not bad, (k, v, bad)
        names = sorted(self.lex, key=len, reverse=True)
        self.name_re = re.compile(r"(?<![\w{])(" + "|".join(map(re.escape, names)) + r")('s|')?(?!\w)")

    def mark_names(self, text):
        def rep(m):
            ps = self.lex[m.group(1)]
            return "{" + (possessive(ps) if m.group(2) == "'s" else ps) + "}"
        return self.name_re.sub(rep, text)

    def tokenize(self, text, tokens, features):
        en = self.en
        ms = list(TOKEN.finditer(text))
        out, quote_open, sent_start = [], False, True
        words = [m.group(0).lower() for m in ms]
        for i, m in enumerate(ms):
            t = m.group(0)
            gap = text[m.end():ms[i + 1].start()] if i + 1 < len(ms) else text[m.end():]
            ws = " " if (gap.strip() == "" and gap) or "-" in gap or "'" in gap.strip() else ""
            if t.startswith("{"):
                tk = en.MToken(text=t, tag="NNP", whitespace=ws, phonemes=t[1:-1],
                               _=en.MToken.Underscore(is_head=True, num_flags="", prespace=False, rating=5))
                out.append(tk)
                sent_start = False
                continue
            if t == '"':
                tag = "``" if not quote_open else "''"
                quote_open = not quote_open
            elif t in PUNCT_TAG:
                tag = PUNCT_TAG[t]
            else:
                lw = t.lower()
                nxt = words[i + 1] if i + 1 < len(words) else None
                ht = HOMOGRAPHS[lw](ms[i - 1].group(0) if i else None, nxt) if lw in HOMOGRAPHS else None
                if ht:
                    tag = ht
                elif lw in DT:
                    tag = "DT"
                elif lw == "to":
                    tag = "TO"
                elif lw in IN:
                    tag = "IN"
                elif lw in PRP:
                    tag = "PRP"
                elif lw in CC:
                    tag = "CC"
                elif t[0].isupper() and not sent_start:
                    tag = "NNP"
                else:
                    tag = "X"
            sent_start = t in ".!?:\""
            out.append(en.MToken(text=t, tag=tag, whitespace=ws,
                                 _=en.MToken.Underscore(is_head=True, num_flags="", prespace=False)))
        return out

    def __call__(self, text):
        text = self.mark_names(normalise(text))
        ps, tokens = self.g2p(text, preprocess=False)
        ps = re.sub(r"\s+", " ", ps).strip()
        unknown = [tk.text for tk in tokens if tk.phonemes is None]
        self.fallbacks = [(tk.text, tk.phonemes) for tk in tokens if 2 in (getattr(tk, "rating", None), tk._.rating)]
        return ps, unknown


# ---------------------------------------------------------------- story text
EXTRACT_JS = r"""
const fs=require('fs'),path=require('path'),vm=require('vm');
const src=process.argv[1];
const rd=f=>fs.existsSync(path.join(src,f))?fs.readFileSync(path.join(src,f),'utf8'):'';
const code=rd('scenes.js')+'\n'+rd('prelude.js')+'\n'+(rd('steps.js')||'const STEPS={},SIDE={};')+'\n'+rd('arch.js')+`
;__out={scenes:[world,...prelude,...scenes,summary,...(typeof ARCH_SCENE!=='undefined'?[ARCH_SCENE]:[])]
 .map(s=>({id:s.id,title:s.title,vo:s.vo})),STEPS,SIDE};`;
const ctx={__out:null};vm.createContext(ctx);vm.runInContext(code,ctx);
process.stdout.write(JSON.stringify(ctx.__out));
"""


def story_clips():
    """id -> list of (text, pause after) segments, in story order."""
    data = json.loads(subprocess.run(["node", "-e", EXTRACT_JS, str(SRC)], capture_output=True, check=True,
                                     encoding="utf-8").stdout)
    clips = {"opening": [(OPENING, 0)]}
    seen = set()
    for sc in data["scenes"]:
        sid = sc["id"]
        if sid == "world" or sid in seen:
            continue
        seen.add(sid)
        if sc.get("title") and sc.get("vo"):
            clips[f"{sid}-intro"] = [(sc["title"].rstrip(".") + ".", PAUSE_HEAD), (sc["vo"], 0)]
        for k, st in enumerate(data["STEPS"].get(sid, [])):
            clips[f"{sid}-{k}"] = step_segments(st)
    for sid, steps in data["STEPS"].items():  # steps of chapters not in the scene list
        if sid != "world" and sid not in seen:
            for k, st in enumerate(steps):
                clips[f"{sid}-{k}"] = step_segments(st)
    for key, s in data["SIDE"].items():
        segs = step_segments(s)
        if s.get("q"):
            q = s["q"].strip().strip("'").strip()
            q = q[0].upper() + q[1:]
            if q[-1] not in ".!?":
                q += "."
            segs[-1] = (segs[-1][0], PAUSE_PARA)
            if s.get("qs"):
                segs += [(q, PAUSE_SRC), (s["qs"].rstrip(".") + ".", 0)]
            else:
                segs += [(q, 0)]
        clips[f"side-{key}"] = segs
    return clips


def step_segments(st):
    segs = [(st["h"].rstrip(".") + ".", PAUSE_HEAD)]
    paras = [p.strip() for p in re.split(r"\n\s*\n", st.get("t", "")) if p.strip()]
    segs += [(p, PAUSE_PARA) for p in paras]
    segs[-1] = (segs[-1][0], 0)
    return segs


# ---------------------------------------------------------------- audio
def ffmpeg(*args):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostdin", "-y", *args], capture_output=True, text=True,
                          encoding="utf-8", errors="replace")


def trim(audio, np):
    """Cut leading/trailing silence to EDGE seconds."""
    frame = int(0.01 * SR)
    n = len(audio) // frame
    rms = np.sqrt((audio[:n * frame].reshape(n, frame) ** 2).mean(1) + 1e-12)
    loud = np.where(20 * np.log10(rms / (rms.max() + 1e-9)) > -40)[0]
    a, b = loud[0] * frame, (loud[-1] + 1) * frame
    pad = np.zeros(int(EDGE * SR), dtype=np.float32)
    return np.concatenate([pad, audio[a:b], pad])


def encode(audio, path, np):
    import wave
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / "in.wav"
        peak = float(np.abs(audio).max())
        if peak > 0.9:  # the model can overshoot full scale; scale rather than clip
            audio = audio * (0.9 / peak)
        pcm = (np.clip(audio, -1, 1) * 32767).astype("<i2")
        with wave.open(str(wav), "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
        r = ffmpeg("-i", str(wav), "-af", f"loudnorm=I={LUFS}:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-")
        st = json.loads(r.stderr[r.stderr.rindex("{"):r.stderr.rindex("}") + 1])
        af = (f"loudnorm=I={LUFS}:TP=-1.5:LRA=11:measured_I={st['input_i']}:measured_TP={st['input_tp']}:"
              f"measured_LRA={st['input_lra']}:measured_thresh={st['input_thresh']}:offset={st['target_offset']}:"
              f"linear=true,aresample={SR}")
        tmp_mp3 = path.with_suffix(".tmp.mp3")
        r = ffmpeg("-i", str(wav), "-af", af, "-ac", "1", "-ar", str(SR), "-c:a", "libmp3lame", "-b:a", BITRATE,
                   "-map_metadata", "-1", "-write_xing", "1", str(tmp_mp3))
        if r.returncode:
            raise RuntimeError(r.stderr[-800:])
        tmp_mp3.replace(path)


def duration(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                       capture_output=True, text=True)
    return round(float(r.stdout.strip()), 2)


class Synth:
    def __init__(self, voice=VOICE):
        import onnxruntime as ort
        from kokoro_onnx import Kokoro
        so = ort.SessionOptions()
        # physical cores: on this 4-core/8-thread laptop 4 threads run twice as fast as the default
        so.intra_op_num_threads = int(os.environ.get("KOKORO_THREADS", 4))
        sess = ort.InferenceSession(str(MODELS / "kokoro-v1.0.onnx"), so, providers=["CPUExecutionProvider"])
        self.k = Kokoro.from_session(sess, str(MODELS / "voices-v1.0.bin"))
        self.voice = voice

    def __call__(self, phoneme_segs, np):
        parts = []
        for ps, pause in phoneme_segs:
            audio, sr = self.k.create(ps, voice=self.voice, speed=SPEED, lang=LANG, is_phonemes=True)
            assert sr == SR
            parts += [audio.astype(np.float32), np.zeros(int(pause * SR), dtype=np.float32)]
        return trim(np.concatenate(parts), np)


def clip_hash(phoneme_segs, voice):
    blob = json.dumps([RECIPE, voice, SPEED, BITRATE, LUFS, EDGE, phoneme_segs], ensure_ascii=False)
    return hashlib.sha1(blob.encode("utf-8")).hexdigest()[:16]


def load_manifest():
    p = OUT / "manifest.json"
    return json.loads(p.read_text(encoding="utf-8")) if p.exists() else {"files": {}}


def save_manifest(files, voice):
    order = list(files)
    man = {"voice": f"Kokoro {voice} (British English, female)", "engine": "Kokoro-82M v1.0 (ONNX, kokoro-onnx) "
           "with misaki G2P (en-GB) and espeak-ng fallback", "license": "Apache-2.0 (Kokoro-82M model and voices); "
           "audio generated locally, free to publish", "format": f"mp3 mono {SR} Hz {BITRATE}bps, {LUFS} LUFS",
           "files": {k: files[k] for k in order}}
    head = json.dumps({k: v for k, v in man.items() if k != "files"}, ensure_ascii=False, indent=1)[:-2]
    body = ",\n".join(f"  {json.dumps(k)}: {json.dumps(v)}" for k, v in man["files"].items())
    (OUT / "manifest.json").write_text(head + ',\n "files": {\n' + body + "\n }\n}\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", help="clip id or prefix")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--show", help="print text and phonemes of a clip id or prefix, make nothing")
    ap.add_argument("--check", action="store_true", help="quality pass over existing clips")
    ap.add_argument("--voice", default=VOICE)
    a = ap.parse_args()
    if a.check:
        return check()
    import numpy as np
    clips = story_clips()
    g2p = G2P()
    if a.show:
        for cid, segs in clips.items():
            if cid.startswith(a.show):
                for text, _ in segs:
                    ps, unk = g2p(text)
                    print(f"[{cid}] {normalise(text)}\n   /{ps}/" + (f"\n   UNKNOWN {unk}" if unk else ""))
        return
    OUT.mkdir(parents=True, exist_ok=True)
    old = load_manifest()["files"]
    files, synth, made = {}, None, 0
    for cid, segs in clips.items():
        psegs = []
        for text, pause in segs:
            ps, unk = g2p(text)
            if unk:
                print(f"  ! {cid}: no phonemes for {unk}")
            psegs.append((ps, pause))
        h = clip_hash(psegs, a.voice)
        f = OUT / f"{cid}.mp3"
        selected = not a.only or cid.startswith(a.only)
        if selected and (a.force or old.get(cid, {}).get("hash") != h or not f.exists()):
            synth = synth or Synth(a.voice)
            encode(synth(psegs, np), f, np)
            made += 1
            files[cid] = {"file": f.name, "dur": duration(f), "hash": h}
            print(f"  made {cid} ({files[cid]['dur']} s)", flush=True)
            save_manifest({**old, **files} if a.only else {**{k: v for k, v in old.items() if k in clips}, **files}, a.voice)
        elif cid in old and f.exists():
            files[cid] = old[cid]
    if not a.only:
        for f in OUT.glob("*.mp3"):
            if f.stem not in clips:
                f.unlink()
                print(f"  removed {f.name}")
        files = {k: files[k] for k in clips if k in files}
    else:
        files = {**old, **files}
    save_manifest(files, a.voice)
    total = sum(f.stat().st_size for f in OUT.glob("*.mp3"))
    print(f"{made} made, {len(files)} clips, {total / 1e6:.1f} MB, {sum(v['dur'] for v in files.values()) / 60:.1f} min")


def check():
    """Every clip exists, speaking rate plausible, no clipping, no long silences."""
    clips = story_clips()
    man = load_manifest()["files"]
    words = {cid: len(re.findall(r"[A-Za-z0-9']+", normalise(" ".join(t for t, _ in segs)))) for cid, segs in clips.items()}
    problems = 0
    for cid in clips:
        f = OUT / f"{cid}.mp3"
        if cid not in man or not f.exists():
            print(f"MISSING {cid}"); problems += 1; continue
        dur = man[cid]["dur"]
        wps = words[cid] / dur
        r = ffmpeg("-i", str(f), "-af", "silencedetect=noise=-45dB:d=1.2,astats=metadata=0", "-f", "null", "-")
        sil = re.findall(r"silence_duration: ([\d.]+)", r.stderr)
        peak = re.findall(r"Peak level dB: ([-\d.inf]+)", r.stderr)
        peak = float(peak[-1]) if peak else 0
        flags = []
        if not 2.0 <= wps <= 3.3:
            flags.append(f"rate {wps:.2f} w/s")
        if sil:
            flags.append(f"silence {max(map(float, sil)):.1f}s")
        if peak > -0.5:
            flags.append(f"peak {peak} dBFS")
        if flags:
            problems += 1
            print(f"{cid}: {dur}s {words[cid]}w " + ", ".join(flags))
    total = sum(f.stat().st_size for f in OUT.glob("*.mp3"))
    print(f"{len(clips)} clips expected, {len(man)} in manifest, {problems} flagged, {total / 1e6:.1f} MB, "
          f"{sum(v['dur'] for v in man.values()) / 60:.1f} min")


if __name__ == "__main__":
    main()
