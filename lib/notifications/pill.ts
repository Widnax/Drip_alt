import { pillReminderObservable } from '../../local-storage'
import i18n from '../../i18n/i18n'
import { AndroidImportance, RepeatFrequency } from '@notifee/react-native'
import NotificationService from './notification-service'
import moment from 'moment'
import { NotificationConfig, Reminder } from './types'

let isSetup: boolean = false

export const pillNotificationConfig: NotificationConfig = {
  id: 'pill',
  title: i18n.t('sideMenu.settings.reminders.pillReminder.title'),
  body: i18n.t('sideMenu.settings.reminders.pillReminder.notification'),
  channel: {
    id: 'pill',
    name: i18n.t('notifications.pill.channelName'),
    importance: AndroidImportance.HIGH,
  },
  data: {
    screen: 'Home',
  },
}

export async function setupPillNotifications() {
  if (isSetup) {
    return
  }
  isSetup = true
  pillReminderObservable(async (reminder: Reminder) => {
    await NotificationService.cancelNotification('pill')

    if (!reminder.enabled) return

    const timestamp = getReminderTimestamp(reminder.time)

    await NotificationService.scheduleNotification(
      pillNotificationConfig,
      timestamp,
      RepeatFrequency.DAILY
    )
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
