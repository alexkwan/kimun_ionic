import { IonList, IonSelectOption, IonSelect, IonItem, IonInput,IonDatetime, IonModal, IonDatetimeButton, IonCol, IonContent, IonGrid, IonHeader, IonPage, IonRow, IonTitle, IonToolbar, IonButton } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Tab1.css';
import { useTranslation } from 'react-i18next';
import { useHistory } from 'react-router-dom';
import React, { useState, useEffect } from 'react';

const Tab1: React.FC = () => {
  const { t } = useTranslation();
  const history = useHistory();
  const today = new Date();
  const currentYear = today.getFullYear();
  const [inputYear, setInputYear] = useState( currentYear );
  const [taiwon, setTaiwon] = useState( '9' );
  const [house_sit, setHouse_sit] = useState( '1' );
  const [isVisible, setIsVisible] = useState(false);
  const [countdown, setCountdown] = useState(20); // Set initial countdown value (in seconds)
  
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isVisible) {
      if (countdown > 0) {
        // Update countdown every second
        timer = setTimeout(() => {
          setCountdown((prev) => prev - 1);
        }, 1000);
      } else {
        // Navigate to the next tab when countdown reaches 0
        // router.push('/next-tab'); // Replace with your target tab route
        setIsVisible(false);
        navigateToTab2();
      }
    }

    // Cleanup timer when component unmounts or countdown stops
    return () => clearTimeout(timer);
  }, [isVisible, countdown]);

  const startCountdown = () => {
    setIsVisible(true);
    setCountdown(20); // Reset countdown value if restarting
  };


  const navigateToTab2 = () => {
    console.log("inside navigateTab2");
    history.push({
      pathname: '/tab2',
      state: {
        message: 'Hello from Tab 1!',
        // timestamp: selectedDate == null? "2024" : selectedDate,
        timestamp: inputYear,
        taiwon: taiwon,
        house_sit: house_sit
      },
  });
  };

  const resetYear = () =>{
    setInputYear(currentYear);
  }

  const handleInputChange = (event: any) => {
    setInputYear(Number(event.target.value)); // Get the value from the event's target
  }; 

  const handleTaiwonChange = (event: any) => {
    setTaiwon(event.detail.value);
  };

  const handleHouse_sitChange = (event: any) => {
    setHouse_sit(event.detail.value);
  };


  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t('appname')} - {t('home')}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonGrid>
          <IonRow>
            <IonCol size='2'></IonCol>
            <IonCol size='8'> <IonInput className='right-align' label={t('input_year')} type="number" placeholder="2024" value={String(inputYear)}
                      onIonInput={handleInputChange}>
              </IonInput>
            </IonCol>
            <IonCol size='2'></IonCol>
          </IonRow>
          <IonRow>
             <IonCol size='2'></IonCol>
             <IonCol size='8'>
             <IonList>
              <IonItem>
                <IonSelect label={t('taiwon')} placeholder={t('taiwon')} value={taiwon} onIonChange={handleTaiwonChange}> 
                  <IonSelectOption value="4">{t('won_4')}</IonSelectOption>
                  <IonSelectOption value="5">{t('won_5')}</IonSelectOption>
                  <IonSelectOption value="6">{t('won_6')}</IonSelectOption>
                  <IonSelectOption value="7">{t('won_7')}</IonSelectOption>
                  <IonSelectOption value="8">{t('won_8')}</IonSelectOption>
                  <IonSelectOption value="9">{t('won_9')}</IonSelectOption>
                  <IonSelectOption value="1">{t('won_1')}</IonSelectOption>
                  <IonSelectOption value="2">{t('won_2')}</IonSelectOption>
                  <IonSelectOption value="3">{t('won_3')}</IonSelectOption>
                </IonSelect>
                </IonItem>
                <IonItem>
                <IonSelect label={t('house_sit')} placeholder={t('house_sit')} value={house_sit} onIonChange={handleHouse_sitChange}>
                  <IonSelectOption value="1">{t('shan_01')}</IonSelectOption>
                  <IonSelectOption value="2">{t('shan_02')}</IonSelectOption>
                  <IonSelectOption value="3">{t('shan_03')}</IonSelectOption>
                  <IonSelectOption value="4">{t('shan_04')}</IonSelectOption>
                  <IonSelectOption value="5">{t('shan_05')}</IonSelectOption>
                  <IonSelectOption value="6">{t('shan_06')}</IonSelectOption>
                  <IonSelectOption value="7">{t('shan_07')}</IonSelectOption>
                  <IonSelectOption value="8">{t('shan_08')}</IonSelectOption>
                  <IonSelectOption value="9">{t('shan_09')}</IonSelectOption>
                  <IonSelectOption value="10">{t('shan_10')}</IonSelectOption>
                  <IonSelectOption value="11">{t('shan_11')}</IonSelectOption>
                  <IonSelectOption value="12">{t('shan_12')}</IonSelectOption>
                  <IonSelectOption value="13">{t('shan_13')}</IonSelectOption>
                  <IonSelectOption value="14">{t('shan_14')}</IonSelectOption>
                  <IonSelectOption value="15">{t('shan_15')}</IonSelectOption>
                  <IonSelectOption value="16">{t('shan_16')}</IonSelectOption>
                  <IonSelectOption value="17">{t('shan_17')}</IonSelectOption>
                  <IonSelectOption value="18">{t('shan_18')}</IonSelectOption>
                  <IonSelectOption value="19">{t('shan_19')}</IonSelectOption>
                  <IonSelectOption value="20">{t('shan_20')}</IonSelectOption>
                  <IonSelectOption value="21">{t('shan_21')}</IonSelectOption>
                  <IonSelectOption value="22">{t('shan_22')}</IonSelectOption>
                  <IonSelectOption value="23">{t('shan_23')}</IonSelectOption>
                  <IonSelectOption value="24">{t('shan_24')}</IonSelectOption>
                </IonSelect>
                </IonItem>
              </IonList>
             </IonCol>
             <IonCol size='2'></IonCol>
          </IonRow>
          <IonRow>
             <IonCol size='2'></IonCol>
             <IonCol className="ion-text-center" size='8'><IonButton onClick={navigateToTab2}>{t('gopun')}</IonButton>
             <IonButton onClick={resetYear}>{t('reset')}</IonButton></IonCol>
             <IonCol size='2'></IonCol>
          </IonRow>
        </IonGrid>
           {/* Layer Display */}
           {isVisible && (
          <div
            style={{
              marginTop: '20px',
              padding: '10px',
              backgroundColor: '#f0f0f0',
              borderRadius: '5px',
              textAlign: 'center',
            }}
          >
            <p>
                {t('wait_message')} <strong>{countdown}</strong> {t('second')}...
            </p>
            <p>{t('ask_subscribe')}</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
