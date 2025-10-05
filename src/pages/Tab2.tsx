import { IonGrid, IonRow, IonCol, IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonLabel } from '@ionic/react';
import './Tab2.css';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { time } from 'ionicons/icons';

const Tab2: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const { message, timestamp, taiwon, house_sit } = (location.state as { message: string; timestamp: number, taiwon: string, house_sit:string }) || {};
  
  const intYear = timestamp == null? 2024: timestamp;
  const strTaiwon = taiwon == null? "9": taiwon;
  const strHouse_sit = house_sit == null? "1" : house_sit;
  const strYear = intYear.toString();
  
  const intTaiwon = Number(strTaiwon);
  const intHouse_sit = Number(strHouse_sit);
  var intHouse_face = intHouse_sit + 12;
  intHouse_face = intHouse_face > 24? intHouse_face - 24: intHouse_face;

  const strShan = "shan_" + String(intHouse_sit).padStart(2, '0');
  const strFace = "shan_" + String(intHouse_face).padStart(2, '0');

  const renLong  = [2,5,8,11,14,17,20,23];
  const tinLong = [1,4,7,10,13,16,19,22];
  const deLong = [3,6,9,12,15,18,21,24];

  const reminder = intYear % 9;
  var centerStar = 1;
  if (reminder == 0){
    centerStar = 2;
  }
  if (reminder == 1){
    centerStar = 1;
  }
  if (reminder == 2){
    centerStar = 9;
  }
  if (reminder == 3){
    centerStar = 8;
  }
  if (reminder == 4){
    centerStar = 7;
  }
  if (reminder == 5){
    centerStar = 6;
  }
  if (reminder == 6){
    centerStar = 5;
  }
  if (reminder == 7){
    centerStar = 4;
  }
  if (reminder == 8){
    centerStar = 3;
  }
  var floatStar = centerStar;
  var kok5 = "star" + floatStar; floatStar++; floatStar = floatStar == 10? 1 : floatStar;
  var kok6 = "star" + floatStar; floatStar++; floatStar = floatStar == 10? 1 : floatStar;
  var kok7 = "star" + floatStar; floatStar++; floatStar = floatStar == 10? 1 : floatStar;
  var kok8 = "star" + floatStar; floatStar++; floatStar = floatStar == 10? 1 : floatStar;
  var kok9 = "star" + floatStar; floatStar++; floatStar = floatStar == 10? 1 : floatStar;
  var kok1 = "star" + floatStar; floatStar++; floatStar = floatStar == 10? 1 : floatStar;
  var kok2 = "star" + floatStar; floatStar++; floatStar = floatStar == 10? 1 : floatStar;
  var kok3 = "star" + floatStar; floatStar++; floatStar = floatStar == 10? 1 : floatStar;
  var kok4 = "star" + floatStar; floatStar++; floatStar = floatStar == 10? 1 : floatStar;

  var won_kok = new Array(10);

  var floatWon = intTaiwon;
  var won_kok5 = "cno_" + floatWon; won_kok[5] = floatWon; floatWon++; floatWon = floatWon == 10? 1 : floatWon;
  var won_kok6 = "cno_" + floatWon; won_kok[6] = floatWon; floatWon++; floatWon = floatWon == 10? 1 : floatWon;
  var won_kok7 = "cno_" + floatWon; won_kok[7] = floatWon; floatWon++; floatWon = floatWon == 10? 1 : floatWon;
  var won_kok8 = "cno_" + floatWon; won_kok[8] = floatWon; floatWon++; floatWon = floatWon == 10? 1 : floatWon;
  var won_kok9 = "cno_" + floatWon; won_kok[9] = floatWon; floatWon++; floatWon = floatWon == 10? 1 : floatWon;
  var won_kok1 = "cno_" + floatWon; won_kok[1] = floatWon; floatWon++; floatWon = floatWon == 10? 1 : floatWon;
  var won_kok2 = "cno_" + floatWon; won_kok[2] = floatWon; floatWon++; floatWon = floatWon == 10? 1 : floatWon;
  var won_kok3 = "cno_" + floatWon; won_kok[3] = floatWon; floatWon++; floatWon = floatWon == 10? 1 : floatWon;
  var won_kok4 = "cno_" + floatWon; won_kok[4] = floatWon; floatWon++; floatWon = floatWon == 10? 1 : floatWon;

  var sit_face = new Array(25);
  for(var i=0; i<25; i++){
    sit_face[i] = "";
    if(i == intHouse_sit)
      sit_face[i] = t('sit');
    if(i == intHouse_face)
      sit_face[i] = t('face');
  };

   // 元旦盤八卦 - 地、天、人元龍
   var eightDir_1 = [24,1,2];
   var eightDir_8 = [3,4,5];
   var eightDir_3 = [6,7,8];
   var eightDir_4 = [9,10,11];
   var eightDir_9 = [12,13,14];
   var eightDir_2 = [15,16,17];
   var eightDir_7 = [18,19,20];
   var eightDir_6 = [21,22,23];

  const getKokWon = (intHouse_sit_face: number) => {
       var rtn = 1;
       if(eightDir_1.includes(intHouse_sit_face)){
           rtn = won_kok[1];
       }else if(eightDir_2.includes(intHouse_sit_face)){
           rtn = won_kok[2];
       }else if(eightDir_3.includes(intHouse_sit_face)){
           rtn = won_kok[3];
       }else if(eightDir_4.includes(intHouse_sit_face)){
           rtn = won_kok[4];
       }else if(eightDir_6.includes(intHouse_sit_face)){
           rtn = won_kok[6];
       }else if(eightDir_7.includes(intHouse_sit_face)){
           rtn = won_kok[7];
       }else if(eightDir_8.includes(intHouse_sit_face)){
           rtn = won_kok[8];
       }else if(eightDir_9.includes(intHouse_sit_face)){
           rtn = won_kok[9];
       }
       return rtn;  
  };

  const getBelongedKon = (intHouse_sit_face: number) => {
    var rtn = 1;
    if(eightDir_1.includes(intHouse_sit_face)){
        rtn = 1;
    }else if(eightDir_2.includes(intHouse_sit_face)){
        rtn = 2;
    }else if(eightDir_3.includes(intHouse_sit_face)){
        rtn = 3;
    }else if(eightDir_4.includes(intHouse_sit_face)){
        rtn = 4;
    }else if(eightDir_6.includes(intHouse_sit_face)){
        rtn = 6;
    }else if(eightDir_7.includes(intHouse_sit_face)){
        rtn = 7;
    }else if(eightDir_8.includes(intHouse_sit_face)){
        rtn = 8;
    }else if(eightDir_9.includes(intHouse_sit_face)){
        rtn = 9;
    }
    return rtn;  
};
  
  const flyDirection = (intHouse_sit_face: number, intWon: number) => {
    var selectedEightDir = eightDir_1;
    var selectedLong = 1;
    if(intWon == 1){
        selectedEightDir = eightDir_1;
    }else if (intWon == 2){
      selectedEightDir = eightDir_2;
    }else if (intWon == 3){
      selectedEightDir = eightDir_3;
    }else if (intWon == 4){
      selectedEightDir = eightDir_4;
    }else if (intWon == 5){
      selectedLong = intHouse_sit_face; // 五運正接取坐向陰陽
    }else if (intWon == 6){
      selectedEightDir = eightDir_6;
    }else if (intWon == 7){
      selectedEightDir = eightDir_7;
    }else if (intWon == 8){
      selectedEightDir = eightDir_8;
    }else if (intWon == 9){
      selectedEightDir = eightDir_9;
    };
    if(intWon != 5){ 
      if(deLong.includes(intHouse_sit_face)){
         selectedLong = selectedEightDir[0];
      }else if (tinLong.includes(intHouse_sit_face)){
         selectedLong = selectedEightDir[1];
      }else{
         selectedLong = selectedEightDir[2];
      }
    };
    //console.log("selectedLong=" + selectedLong);
    var yinLong = [1,7,13,19, 3,9,15,21, 2,8,14,20]
    var rtn = "+";
    if(yinLong.includes(selectedLong)){
      rtn = "-";
    }
    return rtn;       
  };

  const shan = new Array(10);
  var kukwon = getKokWon(intHouse_sit);
  //console.log("sit=" + intHouse_sit);
  //console.log("kukwon=" + kukwon);
  var floatShan = kukwon;
  if(flyDirection(intHouse_sit, kukwon) == "+"){
      shan[5] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      shan[6] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      shan[7] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      shan[8] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      shan[9] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      shan[1] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      shan[2] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      shan[3] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      shan[4] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
  }else {
      shan[5] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      shan[6] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      shan[7] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      shan[8] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      shan[9] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      shan[1] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      shan[2] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      shan[3] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      shan[4] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
  }

  const face = new Array(10);
  kukwon = getKokWon(intHouse_face);
  //console.log("face=" + intHouse_face);
  floatShan = kukwon;
  if(flyDirection(intHouse_face, kukwon) == "+"){
      face[5] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      face[6] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      face[7] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      face[8] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      face[9] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      face[1] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      face[2] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      face[3] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
      face[4] = floatShan; floatShan++; floatShan = floatShan == 10? floatShan = 1: floatShan;
  }else {
      face[5] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      face[6] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      face[7] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      face[8] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      face[9] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      face[1] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      face[2] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      face[3] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
      face[4] = floatShan; floatShan--; floatShan = floatShan == 0? floatShan = 9: floatShan;
  }
  
  var sitKon = getBelongedKon(intHouse_sit);
  var faceKon = getBelongedKon(intHouse_face);
  var poon_kuk = "";
  if( shan[sitKon] == intTaiwon && face[faceKon] == intTaiwon){
    poon_kuk = t('kuk_sit_face');   
  }else if( shan[sitKon] == intTaiwon && face[sitKon] == intTaiwon){
    poon_kuk = t('kuk_2sit');   
  }else if( shan[faceKon] == intTaiwon && face[faceKon] == intTaiwon){
    poon_kuk = t('kuk_2face');   
  }else{
    poon_kuk = t('kuk_sit_face_r');
  }
  
  poon_kuk = "(" + poon_kuk + ")";

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t('appname')} - {t('result')}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
      <IonGrid fixed className="custom-grid">
           <IonRow justify-content-center>
              <IonCol className='custom-col2'>{t('house_sit_face')}{t('sit')}{t(strShan)}{t('face')}{t(strFace)}{poon_kuk}</IonCol>
          </IonRow>
          <IonRow justify-content-center>
             <IonCol size="4" className="custom-col">
                 <IonGrid>
                      <IonRow>
                        <IonCol>{t( shan[4] )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol>{t( face[4] )}</IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( won_kok4 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol>{sit_face[9]}</IonCol>
                         <IonCol>{sit_face[10]}</IonCol>
                         <IonCol>{sit_face[11]}</IonCol>
                      </IonRow>
                </IonGrid>
             </IonCol>
             <IonCol size="4" className="custom-col">
             <IonGrid>
                      <IonRow>
                        <IonCol>{t( shan[9] )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol>{t( face[9] )}</IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( won_kok9 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol>{sit_face[12]}</IonCol>
                         <IonCol>{sit_face[13]}</IonCol>
                         <IonCol>{sit_face[14]}</IonCol>
                      </IonRow>
                </IonGrid>
             </IonCol>
             <IonCol size="4" className="custom-col">
                <IonGrid>
                      <IonRow>
                        <IonCol>{t( shan[2] )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol>{t( face[2] )}</IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( won_kok2 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol>{sit_face[15]}</IonCol>
                         <IonCol>{sit_face[16]}</IonCol>
                         <IonCol>{sit_face[17]}</IonCol>
                      </IonRow>
                </IonGrid>
              </IonCol>
          </IonRow>
          <IonRow justify-content-center>
             <IonCol size="4" className="custom-col"><IonGrid>
                      <IonRow>
                        <IonCol>{t( shan[3] )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol>{t( face[3] )}</IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( won_kok3 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol>{sit_face[8]}</IonCol>
                         <IonCol>{sit_face[7]}</IonCol>
                         <IonCol>{sit_face[6]}</IonCol>
                      </IonRow>
                </IonGrid></IonCol>
             <IonCol size="4" className="custom-col"><IonGrid>
                      <IonRow>
                        <IonCol>{t(shan[5])}</IonCol>
                        <IonCol></IonCol>
                        <IonCol>{t(face[5])}</IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( won_kok5 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol></IonCol>
                      </IonRow>
                </IonGrid></IonCol>
             <IonCol size="4" className="custom-col"><IonGrid>
                      <IonRow>
                        <IonCol>{t( shan[7] )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol>{t(face[7])}</IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( won_kok7 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol>{sit_face[18]}</IonCol>
                         <IonCol>{sit_face[19]}</IonCol>
                         <IonCol>{sit_face[20]}</IonCol>
                      </IonRow>
                </IonGrid></IonCol>
          </IonRow>
          <IonRow justify-content-center>
             <IonCol size="4" className="custom-col"><IonGrid>
                      <IonRow>
                        <IonCol>{t( shan[8] )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol>{t(face[8])}</IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( won_kok8 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol>{sit_face[5]}</IonCol>
                         <IonCol>{sit_face[4]}</IonCol>
                         <IonCol>{sit_face[3]}</IonCol>
                      </IonRow>
                </IonGrid></IonCol>
             <IonCol size="4" className="custom-col"><IonGrid>
                      <IonRow>
                        <IonCol>{t( shan[1] )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol>{t(face[1])}</IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( won_kok1 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol>{sit_face[2]}</IonCol>
                         <IonCol>{sit_face[1]}</IonCol>
                         <IonCol>{sit_face[24]}</IonCol>
                      </IonRow>
                </IonGrid></IonCol>
             <IonCol size="4" className="custom-col"><IonGrid>
                      <IonRow>
                        <IonCol>{t( shan[6] )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol>{t(face[6])}</IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( won_kok6 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol>{sit_face[23]}</IonCol>
                         <IonCol>{sit_face[22]}</IonCol>
                         <IonCol>{sit_face[21]}</IonCol>
                      </IonRow>
                </IonGrid></IonCol>
          </IonRow>
        </IonGrid>
        <IonGrid fixed className="custom-grid">
           <IonRow justify-content-center>
              <IonCol className='custom-col2'>{t('subtitle')} {strYear}</IonCol>
          </IonRow>
          <IonRow justify-content-center>
             <IonCol size="4" className="custom-col">
                 <IonGrid>
                      <IonRow>
                        <IonCol>{t( 'pos_se' )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol></IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( kok4 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol></IonCol>
                      </IonRow>
                </IonGrid>
             </IonCol>
             <IonCol size="4" className="custom-col">
             <IonGrid>
                      <IonRow>
                        <IonCol>{t( 'pos_south' )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol></IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( kok9 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol></IonCol>
                      </IonRow>
                </IonGrid>
             </IonCol>
             <IonCol size="4" className="custom-col">
                <IonGrid>
                      <IonRow>
                        <IonCol>{t( 'pos_sw' )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol></IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( kok2 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol></IonCol>
                      </IonRow>
                </IonGrid>
              </IonCol>
          </IonRow>
          <IonRow justify-content-center>
             <IonCol size="4" className="custom-col"><IonGrid>
                      <IonRow>
                        <IonCol>{t( 'pos_east' )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol></IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( kok3 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol></IonCol>
                      </IonRow>
                </IonGrid></IonCol>
             <IonCol size="4" className="custom-col"><IonGrid>
                      <IonRow>
                        <IonCol></IonCol>
                        <IonCol></IonCol>
                        <IonCol></IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( kok5 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol></IonCol>
                      </IonRow>
                </IonGrid></IonCol>
             <IonCol size="4" className="custom-col"><IonGrid>
                      <IonRow>
                        <IonCol>{t( 'pos_west' )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol></IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( kok7 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol></IonCol>
                      </IonRow>
                </IonGrid></IonCol>
          </IonRow>
          <IonRow justify-content-center>
             <IonCol size="4" className="custom-col"><IonGrid>
                      <IonRow>
                        <IonCol>{t( 'pos_ne' )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol></IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( kok8 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol></IonCol>
                      </IonRow>
                </IonGrid></IonCol>
             <IonCol size="4" className="custom-col"><IonGrid>
                      <IonRow>
                        <IonCol>{t( 'pos_north' )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol></IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( kok1 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol></IonCol>
                      </IonRow>
                </IonGrid></IonCol>
             <IonCol size="4" className="custom-col"><IonGrid>
                      <IonRow>
                        <IonCol>{t( 'pos_nw' )}</IonCol>
                        <IonCol></IonCol>
                        <IonCol></IonCol>
                      </IonRow>
                        <IonCol></IonCol>
                        <IonCol>{t( kok6 )}</IonCol>
                        <IonCol></IonCol>
                      <IonRow>
                         <IonCol></IonCol>
                      </IonRow>
                </IonGrid></IonCol>
          </IonRow>
        </IonGrid>
        <IonGrid fixed className="custom-grid">
           <IonRow justify-content-center>
              <IonCol></IonCol>
          </IonRow>
          <IonRow justify-content-center>
              <IonCol className='custom-col2'>{t('poon_description1')}</IonCol>
              <IonCol className='custom-col2'>{t('poon_description2')}</IonCol>
              <IonCol className='custom-col2'>{t('poon_description3')}</IonCol>
          </IonRow>
          <IonRow justify-content-center>
              <IonCol className='custom-col2'>{t('poon_description4')}</IonCol>
              <IonCol className='custom-col2'>{t('poon_description5')}</IonCol>
              <IonCol className='custom-col2'>{t('poon_description6')}</IonCol>
          </IonRow>
          <IonRow justify-content-center>
              <IonCol className='custom-col2'>{t('poon_description7')}</IonCol>
              <IonCol className='custom-col2'>{t('poon_description8')}</IonCol>
              <IonCol className='custom-col2'>{t('poon_description9')}</IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
