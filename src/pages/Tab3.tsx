import { IonInput, IonSelectOption, IonSelect, IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonButton, IonGrid, IonRow, IonCol, IonList, IonItem, IonLabel } from '@ionic/react';
import './Tab3.css';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';
import React, { useState } from 'react';

const Tab3: React.FC = () => {
  const { t } = useTranslation();
  
  const [lang, setLang] = useState( 'zh' );
  const [subscribe, setSubscribe] = useState( '' );

  const subscribe_status = "no";

  const handleLangChange = (event: any) => {
    setLang(event.detail.value);
    i18n.changeLanguage(event.detail.value);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t('appname')} - {t('setup')}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
         <IonGrid>
          <IonRow>
            <IonCol size='2'></IonCol>
            <IonCol size='8'>
              <IonList>
                <IonItem>
                <IonInput label={t('subscription')} className='right-align' value={subscribe_status} readonly={true}></IonInput>
                </IonItem>
                <IonItem>
                <IonSelect label={t('change_language')} value={lang} onIonChange={handleLangChange}> 
                  <IonSelectOption value="zh">繁體</IonSelectOption>
                  <IonSelectOption value="cn">简体</IonSelectOption>
                </IonSelect>
                </IonItem>
              </IonList>
            </IonCol>
            <IonCol size='2'></IonCol>
          </IonRow>
          </IonGrid>
        </IonContent>
    </IonPage>
  );
};

export default Tab3;
