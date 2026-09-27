import { mucusReminderObservable } from '../../local-storage'
import i18n from '../../i18n/i18n'
import { AndroidImportance, RepeatFrequency } from '@notifee/react-native'
import NotificationService from './notification-service'
import moment from 'moment'
import { NotificationConfig, NotificationType } from './types'

let isSetup: boolean = false

export type MucusReminder = {
  enabled: boolean
  count: number
  times: string[]
}

export async function setupMucusNotifications() {
  if (isSetup) {
    return
  }
  isSetup = true
  mucusReminderObservable(async (reminder: MucusReminder) => {
    await NotificationService.cancelNotification('mucus_0')
    await NotificationService.cancelNotification('mucus_1')
    await NotificationService.cancelNotification('mucus_2')

    if (!reminder.enabled) return

    const count = Math.min(Math.max(reminder.count || 1, 1), 3)

    for (let i = 0; i < count; i++) {
      const time = reminder.times?.[i] || '12:00'
      const timestamp = getReminderTimestamp(time)
      const notificationId: NotificationType = `mucus_${i}` as NotificationType

      const config: NotificationConfig = {
        id: notificationId,
        title: i18n.t('sideMenu.settings.reminders.mucusReminder.title'),
        body: i18n.t('sideMenu.settings.reminders.mucusReminder.notification'),
        channel: {
          id: 'mucus' as NotificationType,
          name: i18n.t('notifications.mucus.channelName'),
          importance: AndroidImportance.HIGH,
        },
        data: {
          screen: 'Home',
        },
      }

      await NotificationService.scheduleNotification(
        config,
        timestamp,
        RepeatFrequency.DAILY
      )
    }
  }, false)
}

function getReminderTimestamp(time: string): number {
  const [hours, minutes] = time.split(':').map(Number)
  const reminderDate = moment().hours(hours).minutes(minutes).seconds(0)

  if (reminderDate.isBefore(moment())) {
    return reminderDate.add(1, 'd').valueOf()
  }

  return reminderDate.valueOf()
}
