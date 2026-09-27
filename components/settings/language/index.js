import React from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native'
import AppPage from '../../common/app-page'
import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '../../../i18n/constants'
import AppText from '../../common/app-text'
import { Colors, Containers, Sizes, Spacing } from '../../../styles'
import { saveLanguage } from '../../../local-storage'
import { showToast } from '../../helpers/general'

const Language = () => {
  const { t, i18n } = useTranslation(null, {
    keyPrefix: 'sideMenu.settings.language',
  })
  const onPress = (lang) => {
    if (lang !== i18n.language) {
      i18n.changeLanguage(lang)
      saveLanguage(lang)
      showToast(t('restartReminder'))
    }
  }

  return (
    <AppPage title={t('title')}>
      <View style={styles.container}>
        {Object.values(LANGUAGES).map((lang) => {
          const isActive = lang === i18n.language
          const boxStyle = [styles.box, isActive && styles.boxActive]
          const textStyle = [styles.text, isActive && styles.textActive]
          return (
            <TouchableOpacity
              key={lang}
              onPress={() => onPress(lang)}
              style={boxStyle}
            >
              <AppText style={textStyle}>{t(`languages.${lang}`)}</AppText>
            </TouchableOpacity>
          )
        })}

        <AppText style={styles.reminderText}>{t('restartReminder')}</AppText>
      </View>
    </AppPage>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.small,
  },
  box: {
    ...Containers.box,
    marginVertical: Spacing.tiny,
  },
  boxActive: {
    ...Containers.boxActive,
  },
  text: {
    color: Colors.orange,
  },
  textActive: {
    color: 'white',
  },
  reminderText: {
    color: Colors.greyDark,
    fontSize: Sizes.small,
    marginTop: Spacing.medium,
    fontStyle: 'italic',
  },
})

export default Language
