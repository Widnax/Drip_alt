import React, { useState } from 'react'
import { Platform } from 'react-native'
import DateTimePicker from 'react-native-modal-datetime-picker'

import AppSwitch from '../../common/app-switch'

import {
  savePillReminder,
  pillReminderObservable,
} from '../../../local-storage'
import padWithZeros from '../../helpers/pad-time-with-zeros'

import { useTranslation } from 'react-i18next'

const PillReminder = () => {
  const { t } = useTranslation(null, {
    keyPrefix: 'sideMenu.settings.reminders.pillReminder',
  })
  const [isEnabled, setIsEnabled] = useState(
    pillReminderObservable.value.enabled
  )
  const [isTimePickerVisible, setIsTimePickerVisible] = useState(false)
  const [time, setTime] = useState(pillReminderObservable.value.time)

  const pillReminderToggle = (value) => {
    if (value) {
      setIsTimePickerVisible(true)
    } else {
      savePillReminder({ time, enabled: false })
      setIsEnabled(false)
    }
  }

  const onPickDate = (date) => {
    const formattedTime = padWithZeros(date)
    setIsEnabled(true)
    setIsTimePickerVisible(false)
    setTime(formattedTime)
    savePillReminder({ time: formattedTime, enabled: true })
  }

  const onPickDateCancel = () => {
    setIsTimePickerVisible(false)
  }

  const reminderText =
    time && isEnabled ? t('timeSet', { time }) : t('noTimeSet')

  return (
    <>
      <AppSwitch
        onToggle={pillReminderToggle}
        text={reminderText}
        value={isEnabled}
      />
      <DateTimePicker
        isVisible={isTimePickerVisible}
        mode="time"
        onConfirm={onPickDate}
        onCancel={onPickDateCancel}
        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
      />
    </>
  )
}

export default PillReminder
