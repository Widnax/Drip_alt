import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { LocaleConfig } from 'react-native-calendars'
import moment from 'moment'
import 'moment/locale/fr'
import 'moment/locale/de'

// translation files
import en from './en.json'
import de from './de.json'
import fr from './fr.json'

const resources = {
  'en-US': { translation: en },
  'de-DE': { translation: de },
  'fr-FR': { translation: fr },
}

// Setup react-native-calendars locales
LocaleConfig.locales['fr'] = {
  monthNames: [
    'Janvier',
    'Février',
    'Mars',
    'Avril',
    'Mai',
    'Juin',
    'Juillet',
    'Août',
    'Septembre',
    'Octobre',
    'Novembre',
    'Décembre',
  ],
  monthNamesShort: [
    'Janv.',
    'Févr.',
    'Mars',
    'Avril',
    'Mai',
    'Juin',
    'Juil.',
    'Août',
    'Sept.',
    'Oct.',
    'Nov.',
    'Déc.',
  ],
  dayNames: [
    'Dimanche',
    'Lundi',
    'Mardi',
    'Mercredi',
    'Jeudi',
    'Vendredi',
    'Samedi',
  ],
  dayNamesShort: ['Di.', 'Lu.', 'Ma.', 'Me.', 'Je.', 'Ve.', 'Sa.'],
  today: "Aujourd'hui",
}

LocaleConfig.locales['de'] = {
  monthNames: [
    'Januar',
    'Februar',
    'März',
    'April',
    'Mai',
    'Juni',
    'Juli',
    'August',
    'September',
    'Oktober',
    'November',
    'Dezember',
  ],
  monthNamesShort: [
    'Jan.',
    'Feb.',
    'März',
    'Apr.',
    'Mai',
    'Juni',
    'Juli',
    'Aug.',
    'Sept.',
    'Okt.',
    'Nov.',
    'Dez.',
  ],
  dayNames: [
    'Sonntag',
    'Montag',
    'Dienstag',
    'Mittwoch',
    'Donnerstag',
    'Freitag',
    'Samstag',
  ],
  dayNamesShort: ['So.', 'Mo.', 'Di.', 'Mi.', 'Do.', 'Fr.', 'Sa.'],
  today: 'Heute',
}

LocaleConfig.locales['en'] = {
  monthNames: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  monthNamesShort: [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ],
  dayNames: [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ],
  dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  today: 'Today',
}

// Copy to full tag names as well
LocaleConfig.locales['fr-FR'] = LocaleConfig.locales['fr']
LocaleConfig.locales['de-DE'] = LocaleConfig.locales['de']
LocaleConfig.locales['en-US'] = LocaleConfig.locales['en']

export const updateLocale = (lng) => {
  if (!lng) return
  const langCode = lng.split('-')[0] // 'fr', 'de', 'en'
  moment.locale(langCode)
  LocaleConfig.defaultLocale = LocaleConfig.locales[lng] ? lng : langCode
}

i18n.use(initReactI18next).init({
  resources,
  fallbackLng: 'en-US',

  interpolation: {
    escapeValue: false, // not needed for react as it escapes by default
  },
})

i18n.on('languageChanged', (lng) => {
  updateLocale(lng)
})

// Initialize with current language
updateLocale(i18n.language)

export default i18n
