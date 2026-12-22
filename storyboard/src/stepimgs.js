/* Which original painting appears with which story step (scene: {step index: file in img/}),
   and with which side story. Every painting of a chapter also shows in the panel's gallery. */
const STEPIMG={
birth:{0:'babur-andijan-gate.jpg',1:'umar-shaikh.jpg',5:'gur-e-amir.jpg'},
timurids:{0:'princes-house-of-timur.jpg',3:'husayn-bayqara.jpg',5:'shaybani-khan.jpg'},
india1483:{0:'lodi-gardens.jpg',5:'vijayanagara-hampi.jpg'},
akhsi:{0:'babur-akhsi-defence.jpg',2:'babur-enthroned-1494.jpg',5:'babur-grandmother.jpg'},
fergana:{0:'babur-samarkand-1497.jpg',3:'babur-shaybani-combat.jpg'},
kabul:{0:'babur-kabul-1504.jpg',1:'babur-herat-1506.jpg',5:'ibrahim-lodi.jpg'},
panipat:{0:'babur-portrait.jpg',2:'panipat-1526.jpg'},
khanwa:{2:'khanwa-1527.jpg'},
humayun:{0:'babur-names-humayun.jpg',2:'sher-shah.jpg',4:'humayun-portrait.jpg',6:'humayun-tahmasp.jpg'},
sur:{0:'sher-shah-rupee.jpg',3:'sher-shah-tomb.jpg'},
akbar1:{2:'bairam-khan.jpg',3:'hemu-captured.jpg',4:'akbar-hawai.jpg',6:'chittor-siege.jpg'},
akbar2:{0:'fatehpur-construction.jpg',1:'akbar-surat.jpg',2:'haldighati.jpg'},
akbar3:{0:'akbar-portrait.jpg',1:'ibadat-khana.jpg',2:'abul-fazl-akbarnama.jpg'},
jahangir:{0:'jahangir-portrait.jpg',2:'nur-jahan.jpg',4:'thomas-roe.jpg',6:'jahangir-weighs-khurram.jpg'},
shahjahan:{0:'shah-jahan-peacock-throne.jpg',1:'mumtaz-mahal.jpg',3:'taj-mahal.jpg',6:'red-fort.jpg'},
succession:{1:'dara-shikoh.jpg',3:'aurangzeb-elephant.jpg',4:'samugarh.jpg'},
rebels:{0:'aurangzeb-portrait.jpg',1:'shivaji.jpg'},
deccan:{2:'golconda-siege.jpg',3:'sambhaji.jpg',5:'gobind-singh.jpg'},
decline:{3:'nadir-shah.jpg',4:'karnal-1739.jpg',6:'panipat-1761.jpg'},
summary:{0:'babur-portrait.jpg',1:'humayun-portrait.jpg',2:'akbar-portrait.jpg',3:'jahangir-portrait.jpg',4:'shah-jahan-peacock-throne.jpg',5:'aurangzeb-portrait.jpg'}
};
const SIDEIMG={gardens:'babur-garden-of-fidelity.jpg',panipat:'panipat-1526.jpg',persia:'humayun-tahmasp.jpg',humayuntomb:'humayun-tomb.jpg',ibadat:'buland-darwaza.jpg',roe:'jahangir-roe.jpg',nurjahan:'nur-jahan-feast.jpg',taj:'taj-mahal.jpg',dara:'shah-jahan-dara.jpg',chain:'jahangir-sufi-shaikh.jpg'};
for(const s in STEPIMG)for(const k in STEPIMG[s])if(STEPS[s]&&STEPS[s][k])STEPS[s][k].img=STEPIMG[s][k];
for(const k in SIDEIMG)if(SIDE[k])SIDE[k].img=SIDEIMG[k];
/* the painting shown in a character's card */
const PORTRAITS={babur:'babur-portrait.jpg',humayun:'humayun-portrait.jpg',akbar:'akbar-portrait.jpg',jahangir:'jahangir-portrait.jpg',shahjahan:'shah-jahan-peacock-throne.jpg',aurangzeb:'aurangzeb-portrait.jpg',umarshaikh:'umar-shaikh.jpg',husayn:'husayn-bayqara.jpg',shaybani:'shaybani-khan.jpg',ibrahim:'ibrahim-lodi.jpg',shersha:'sher-shah.jpg',bairam:'bairam-khan.jpg',hemu:'hemu-captured.jpg',abulfazl:'abul-fazl-akbarnama.jpg',nurjahan:'nur-jahan.jpg',mumtaz:'mumtaz-mahal.jpg',roe:'thomas-roe.jpg',dara:'dara-shikoh.jpg',shivaji:'shivaji.jpg',gobind:'gobind-singh.jpg',nadir:'nadir-shah.jpg',sanga:'khanwa-1527.jpg',pratap:'haldighati.jpg',aisan:'babur-grandmother.jpg'};
