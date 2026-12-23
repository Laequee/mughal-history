/* modern.js - what each historical place and power is called today.
   TODAY: place name (the part of a map label before ':' or ',') -> modern place and country.
   TODAY_R: regions and powers (big map labels) -> the modern countries or states they cover. */
const TODAY={
'Agra':'Agra, Uttar Pradesh, India','Ahmadnagar':'Ahilyanagar (Ahmednagar), Maharashtra, India','Ahmedabad':'Ahmedabad, Gujarat, India',
'Ajmer':'Ajmer, Rajasthan, India','Akhsi':'ruins of Akhsikent, near Namangan, Uzbekistan','Amber':'Amer, near Jaipur, India',
'Amritsar':'Amritsar, Punjab, India','Anandpur':'Anandpur Sahib, Punjab, India','Andijan':'Andijan, Uzbekistan',
'Asirgarh':'Asirgarh, Madhya Pradesh, India','Badshahi Mosque':'Lahore, Pakistan','Bagh-e Babur':'Kabul, Afghanistan',
'Balkh':'Balkh, Afghanistan','Bengal':'Bangladesh and West Bengal, India','Bhera':'Bhera, Punjab, Pakistan',
'Bibi Ka Maqbara':'Chhatrapati Sambhajinagar (Aurangabad), India','Bidar':'Bidar, Karnataka, India','Bijapur':'Vijayapura, Karnataka, India',
'Bukhara':'Bukhara, Uzbekistan','Burhanpur':'Burhanpur, Madhya Pradesh, India','Cairo':'Cairo, Egypt',
'Champaner':'Champaner, Gujarat, India','Chanderi':'Chanderi, Madhya Pradesh, India','Chausa':'Chausa, Bihar, India',
'Chittagong':'Chattogram, Bangladesh','Chittor':'Chittorgarh, Rajasthan, India','Constantinople':'Istanbul, Türkiye',
'Cuttack':'Cuttack, Odisha, India','Daulatabad':'Daulatabad, Maharashtra, India','Delhi':'Delhi, India',
'Deorai':'near Ajmer, Rajasthan, India','Dhaka':'Dhaka, Bangladesh','Dharmat':'near Ujjain, Madhya Pradesh, India',
'Dikh-kat':'hills near Istaravshan, Tajikistan','Fatehpur Sikri':'Fatehpur Sikri, Uttar Pradesh, India',
'Gaur':'ruins near Malda, West Bengal, India','Ghaghra':'Ghaghra river, Bihar, India','Golconda':'Golconda, Hyderabad, India',
'Gujarat':'Gujarat, India','Haldighati':'Haldighati, Rajasthan, India','Herat':'Herat, Afghanistan','Hisar':'Hisor, near Dushanbe, Tajikistan',
"Humayun's Tomb":'Delhi, India','Hyderabad':'Hyderabad, Telangana, India','Itmad-ud-Daulah':'Agra, India',
'Jinji':'Gingee, Tamil Nadu, India','Kabul':'Kabul, Afghanistan','Kalanaur':'Kalanaur, Punjab, India',
'Kalinjar':'Kalinjar, Uttar Pradesh, India','Kandahar':'Kandahar, Afghanistan','Kangra':'Kangra, Himachal Pradesh, India',
'Kannauj':'Kannauj, Uttar Pradesh, India','Karnal':'Karnal, Haryana, India','Kashmir':'Kashmir, divided between India, Pakistan and China',
'Khajwa':'Khajuha, Uttar Pradesh, India','Khanwa':'Khanwa, Rajasthan, India','Khujand':'Khujand, Tajikistan',
'Khuldabad':'Khuldabad, Maharashtra, India','Lahore':'Lahore, Pakistan','Mandu':'Mandu, Madhya Pradesh, India',
'Mecca':'Mecca, Saudi Arabia','Orissa':'Odisha, India','Osh':'Osh, Kyrgyzstan','Panipat':'Panipat, Haryana, India',
'Plassey':'Palashi, West Bengal, India','Pune':'Pune, Maharashtra, India','Purandar':'Purandar fort, near Pune, India',
'Qazvin':'Qazvin, Iran','Raigad':'Raigad fort, Maharashtra, India','Rajmahal':'Rajmahal, Jharkhand, India',
'Rajput revolt':'Rajasthan, India','Rangoon':'Yangon, Myanmar','Ranthambore':'Ranthambore, Rajasthan, India',
'Red Fort':'Delhi, India','Rohtas Fort':'near Jhelum, Punjab, Pakistan','Samarkand':'Samarkand, Uzbekistan',
'Samugarh':'near Agra, India','Saraighat':'Guwahati, Assam, India','Sasaram':'Sasaram, Bihar, India',
'Shahjahanabad':'Old Delhi, India','Shalimar Bagh':'Srinagar, Kashmir, India','Sikandra':'Sikandra, Agra, India',
"Akbar's tomb":'Sikandra, Agra, India','Sindh':'Sindh, Pakistan','Sirhind':'Sirhind, Punjab, India',
'Srinagar':'Srinagar, Kashmir, India','Surat':'Surat, Gujarat, India','Tabriz':'Tabriz, Iran','Taj Mahal':'Agra, India',
'Tashkent':'Tashkent, Uzbekistan','Thatta':'Thatta, Sindh, Pakistan','Tulapur':'Tulapur, near Pune, India',
'Udaipur':'Udaipur, Rajasthan, India','Umerkot':'Umerkot, Sindh, Pakistan','Vijayanagara':'Hampi, Karnataka, India'
};
const TODAY_R={
w_ottoman:'Türkiye and the Balkans',w_mamluk:'Egypt, Syria and the Levant',w_aqq:'Iran, Iraq and eastern Türkiye',
w_timurid:'Uzbekistan, Tajikistan, Afghanistan, Turkmenistan',w_moghul:'Kyrgyzstan, SE Kazakhstan, Xinjiang (China)',w_uzbek:'Kazakhstan',
w_delhi:'northern India',w_sindh:'Sindh, Pakistan',w_multan:'Punjab, Pakistan',w_gujarat:'Gujarat, India',w_malwa:'Madhya Pradesh, India',
w_mewar:'Rajasthan, India',w_bengal:'Bangladesh and West Bengal',w_gajapati:'Odisha, India',w_bahmani:'Maharashtra, Telangana, Karnataka',
w_vijay:'Karnataka, Andhra Pradesh, Tamil Nadu',
'Ahom kingdom':'Assam, India','Ahoms':'Assam, India','Awadh':'Uttar Pradesh, India','Bengal under the EIC':'Bangladesh, West Bengal, Bihar',
'Bijapur':'Karnataka and Maharashtra, India','Deccan sultanates':'the Deccan, India','Durrani Empire':'Afghanistan and Pakistan',
'Golconda':'Telangana and Andhra Pradesh, India','Gujarat Sultanate':'Gujarat, India','Hyderabad (Nizam)':'Telangana and parts of Maharashtra',
'Lodi Sultanate':'northern India','Maratha Confederacy':'Maharashtra and central India','Marathas':'Maharashtra, India','Mewar':'Rajasthan, India',
'Mysore':'Karnataka, India','Rajput confederacy':'Rajasthan, India','Safavid Persia':'Iran','Shaybanid Uzbeks':'Uzbekistan','Uzbeks':'Uzbekistan',
'Sur Empire':'northern India and Pakistan','Timurid Herat':'Afghanistan','Vijayanagara':'Karnataka, Andhra Pradesh, Tamil Nadu',
FERGANA:'Uzbekistan · Kyrgyzstan · Tajikistan',KABUL:'Afghanistan'
};
/* full modern name for cards; short form for the map (drops the name when it has not changed) */
function todayKey(n){return String(n).split(/[:,(]/)[0].trim().replace(/ (lost|sacked|falls)$/,'')}
function todayOf(n){return TODAY[todayKey(n)]||''}
const TODAY_MAP={'Akhsi':'Uzbekistan','Bibi Ka Maqbara':'Aurangabad, India','Ahmadnagar':'Ahilyanagar, India','Kashmir':'India · Pakistan · China',
 'Dikh-kat':'Tajikistan','Gaur':'Malda, India','Rohtas Fort':'Jhelum, Pakistan','Daulatabad':'Maharashtra, India','Bengal':'Bangladesh · West Bengal'};
function todayShort(n){const k=todayKey(n),t=TODAY[k];if(!t)return '';if(TODAY_MAP[k])return TODAY_MAP[k];let s=t.startsWith(k+', ')?t.slice(k.length+2):t;
 if(s.length>26)s=s.split(', ').slice(-2).join(', ');return s}
/* a small italic "today" line for the map */
function todayLine(x,y,t,fs,anchor){if(!t)return '';return `<text class="today" x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${fs.toFixed(1)}" text-anchor="${anchor}" font-style="italic" fill="#5b4a36" stroke="#f6ecd2" stroke-width="${(fs/4).toFixed(1)}" paint-order="stroke" stroke-linejoin="round">${esc(t)}</text>`}
