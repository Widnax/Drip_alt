import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { StyleSheet, View, TouchableOpacity } from 'react-native'
import { useTranslation } from 'react-i18next'

import AppPage from './common/app-page'
import AppText from './common/app-text'
import Button from './common/button'

import { LANGUAGES } from '../i18n/constants'
import { Colors, Containers, Sizes, Spacing } from '../styles'

const NATIVE_LANGUAGE_NAMES = {
  'en-US': 'English',
  'de-DE': 'Deutsch',
  'fr-FR': 'Français',
}

export default function SelectLanguageOnboarding({ onSelectLanguage }) {
  const { t, i18n } = useTranslation()
  const [selectedLang, setSelectedLang] = useState(i18n.language || 'en-US')

  const handleSelect = (lang) => {
    setSelectedLang(lang)
    i18n.changeLanguage(lang)
  }

  const handleConfirm = () => {
    onSelectLanguage(selectedLang)
  }

  return (
    <AppPage title={t('sideMenu.settings.language.title')}>
      <View style={styles.container}>
        {Object.values(LANGUAGES).map((lang) => {
          const isActive = lang === selectedLang
          const boxStyle = [styles.box, isActive && styles.boxActive]
          const textStyle = [styles.text, isActive && styles.textActive]

          return (
            <TouchableOpacity
              key={lang}
              onPress={() => handleSelect(lang)}
              style={boxStyle}
            >
              <AppText style={textStyle}>
                {NATIVE_LANGUAGE_NAMES[lang] ||
                  t(`sideMenu.settings.language.languages.${lang}`)}
              </AppText>
            </TouchableOpacity>
          )
        })}

        <View style={styles.buttonContainer}>
          <Button isCTA onPress={handleConfirm} testID="languageConfirmButton">
            {t('shared.ok')}
          </Button>
        </View>
      </View>
    </AppPage>
  )
}

SelectLanguageOnboarding.propTypes = {
  onSelectLanguage: PropTypes.func.isRequired,
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.small,
  },
  box: {
    ...Containers.box,
    marginVertical: Spacing.tiny,
    paddingVertical: Spacing.small,
    paddingHorizontal: Spacing.base,
    alignItems: 'center',
  },
  boxActive: {
    ...Containers.boxActive,
  },
  text: {
    color: Colors.orange,
    fontSize: Sizes.subtitle,
  },
  textActive: {
    color: 'white',
    fontSize: Sizes.subtitle,
  },
  buttonContainer: {
    marginTop: Spacing.large,
    alignItems: 'center',
  },
})
