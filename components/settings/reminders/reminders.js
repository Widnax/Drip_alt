import React from 'react'
import { useTranslation } from 'react-i18next'
import { Alert, Pressable } from 'react-native'

import AppPage from '../../common/app-page'
import Segment from '../../common/segment'
import TemperatureReminder from './temperature-reminder'
import PeriodReminder from './period-reminder'
import PillReminder from './pill-reminder'
import MucusReminder from './mucus-reminder'

import {
  periodPredictionObservable,
  temperatureTrackingCategoryObservable,
  mucusTrackingCategoryObservable,
} from '../../../local-storage'

const Reminders = () => {
  const { t } = useTranslation(null, {
    keyPrefix: 'sideMenu.settings.reminders',
  })

  const periodReminderDisabledPrompt = () => {
    if (!periodPredictionObservable.value) {
      Alert.alert(
        t('periodReminder.alert.title'),
        t('periodReminder.alert.text')
      )
    }
  }

  const tempReminderDisabledPrompt = () => {
    if (!temperatureTrackingCategoryObservable.value) {
      Alert.alert(
        t('temperatureReminder.alert.title'),
        t('temperatureReminder.alert.text')
      )
    }
  }

  const mucusReminderDisabledPrompt = () => {
    if (!mucusTrackingCategoryObservable.value) {
      Alert.alert(t('mucusReminder.alert.title'), t('mucusReminder.alert.text'))
    }
  }

  return (
    <AppPage>
      <Pressable onPress={periodReminderDisabledPrompt}>
        <Segment title={t('periodReminder.title')}>
          <PeriodReminder />
        </Segment>
      </Pressable>
      <Pressable onPress={tempReminderDisabledPrompt}>
        <Segment title={t('temperatureReminder.title')}>
          <TemperatureReminder />
        </Segment>
      </Pressable>
      <Segment title={t('pillReminder.title')}>
        <PillReminder />
      </Segment>
      <Pressable onPress={mucusReminderDisabledPrompt}>
        <Segment title={t('mucusReminder.title')} last>
          <MucusReminder />
        </Segment>
      </Pressable>
    </AppPage>
  )
}

export default Reminders
