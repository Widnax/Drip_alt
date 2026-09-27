import React, { useState } from 'react'
import { StyleSheet, View, TouchableOpacity, Platform } from 'react-native'
import DateTimePicker from 'react-native-modal-datetime-picker'

import AppSwitch from '../../common/app-switch'
import AppText from '../../common/app-text'

import {
  saveMucusReminder,
  mucusReminderObservable,
  mucusTrackingCategoryObservable,
} from '../../../local-storage'
import padWithZeros from '../../helpers/pad-time-with-zeros'

import { useTranslation } from 'react-i18next'
import { Colors, Containers, Spacing, Sizes } from '../../../styles'

const MucusReminder = () => {
  const { t } = useTranslation(null, {
    keyPrefix: 'sideMenu.settings.reminders.mucusReminder',
  })

  const initialData = mucusReminderObservable.value || {
    enabled: false,
    count: 1,
    times: ['12:00', '17:00', '21:00'],
  }

  const [isEnabled, setIsEnabled] = useState(initialData.enabled)
  const [count, setCount] = useState(initialData.count || 1)
  const [times, setTimes] = useState(
    initialData.times && initialData.times.length >= 3
      ? initialData.times
      : ['12:00', '17:00', '21:00']
  )

  const [activePickerIndex, setActivePickerIndex] = useState(null)

  const isMucusCategoryEnabled = mucusTrackingCategoryObservable.value

  const mucusReminderToggle = (value) => {
    setIsEnabled(value)
    saveMucusReminder({
      enabled: value,
      count,
      times,
    })
  }

  const handleFrequencyChange = (newCount) => {
    setCount(newCount)
    saveMucusReminder({
      enabled: isEnabled,
      count: newCount,
      times,
    })
  }

  const onPickTime = (date) => {
    if (activePickerIndex === null) return
    const formattedTime = padWithZeros(date)
    const newTimes = [...times]
    newTimes[activePickerIndex] = formattedTime
    setTimes(newTimes)
    setActivePickerIndex(null)

    saveMucusReminder({
      enabled: isEnabled,
      count,
      times: newTimes,
    })
  }

  const activeTimesFormatted = times.slice(0, count).join(', ')

  const reminderText =
    isEnabled && activeTimesFormatted
      ? count === 1
        ? t('timeSet_one', { time: times[0] })
        : t('timeSet_other', { count, times: activeTimesFormatted })
      : t('noTimeSet')

  return (
    <>
      <AppSwitch
        onToggle={mucusReminderToggle}
        text={reminderText}
        value={isEnabled && isMucusCategoryEnabled}
        disabled={!isMucusCategoryEnabled}
      />

      {isEnabled && isMucusCategoryEnabled && (
        <View style={styles.detailsContainer}>
          <AppText style={styles.label}>{t('frequency')}</AppText>
          <View style={styles.frequencyRow}>
            {[1, 2, 3].map((num) => {
              const isActive = num === count
              return (
                <TouchableOpacity
                  key={num}
                  style={[
                    styles.freqButton,
                    isActive && styles.freqButtonActive,
                  ]}
                  onPress={() => handleFrequencyChange(num)}
                >
                  <AppText
                    style={[styles.freqText, isActive && styles.freqTextActive]}
                  >
                    {num}
                  </AppText>
                </TouchableOpacity>
              )
            })}
          </View>

          <View style={styles.timesRow}>
            {Array.from({ length: count }).map((_, index) => (
              <TouchableOpacity
                key={index}
                style={styles.timeBox}
                onPress={() => setActivePickerIndex(index)}
              >
                <AppText style={styles.timeLabel}>
                  {t('reminderTime', { number: index + 1 })}
                </AppText>
                <AppText style={styles.timeValue}>
                  {times[index] || '12:00'}
                </AppText>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <DateTimePicker
        isVisible={activePickerIndex !== null}
        mode="time"
        onConfirm={onPickTime}
        onCancel={() => setActivePickerIndex(null)}
        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
      />
    </>
  )
}

const styles = StyleSheet.create({
  detailsContainer: {
    marginTop: Spacing.small,
  },
  label: {
    fontSize: Sizes.small,
    color: Colors.greyDark,
    marginBottom: Spacing.tiny,
  },
  frequencyRow: {
    flexDirection: 'row',
    marginBottom: Spacing.small,
  },
  freqButton: {
    ...Containers.box,
    minWidth: 54,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.medium,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.small,
    borderRadius: 8,
  },
  freqButtonActive: {
    ...Containers.boxActive,
  },
  freqText: {
    color: Colors.orange,
    fontSize: Sizes.base,
    fontWeight: 'bold',
  },
  freqTextActive: {
    color: 'white',
    fontSize: Sizes.base,
    fontWeight: 'bold',
  },
  timesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  timeBox: {
    ...Containers.box,
    minWidth: 80,
    marginRight: Spacing.small,
    marginBottom: Spacing.tiny,
    paddingHorizontal: Spacing.small,
    paddingVertical: Spacing.small,
    alignItems: 'center',
    borderRadius: 8,
  },
  timeLabel: {
    fontSize: Sizes.footnote,
    color: Colors.greyDark,
  },
  timeValue: {
    fontSize: Sizes.small,
    color: Colors.orange,
    fontWeight: 'bold',
  },
})

export default MucusReminder
