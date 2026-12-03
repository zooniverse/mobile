import React, { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, TouchableOpacity, useWindowDimensions, View } from 'react-native'
import Modal from 'react-native-modal'
import Icon from '@react-native-vector-icons/fontisto/static'
import { useTranslation } from 'react-i18next'

import FontedText from '../common/FontedText'
import ButtonLarge from './ButtonLarge'

export function getSubjectStatus(subject) {
  if (!subject) return null
  if (subject.finished_workflow) return 'workflowFinished'
  if (subject.user_has_finished_workflow) return 'volunteerFinished'
  if (subject.retired) return 'retired'
  if (subject.already_seen) return 'alreadySeen'
  return null
}

const SubjectStatusBanner = ({ status }) => {
  const { t } = useTranslation('platform')
  const [expanded, setExpanded] = useState(false)
  const { width } = useWindowDimensions()
  const singleRow = width >= 375
  const wide = width >= 430
  const workflowFinished = status === 'workflowFinished'
  const compact = singleRow && (workflowFinished ? !wide : width < 540)
  const compactFontSize = {
    workflowFinished: 13,
    volunteerFinished: wide ? 13 : 12,
    retired: wide ? 12 : width >= 390 ? 11 : 10.5,
    alreadySeen: wide ? 13 : 12,
  }
  const labelStyle = [
    styles.label,
    compact && {
      fontSize: compactFontSize[status],
      letterSpacing: workflowFinished ? 0.35 : 0,
    },
  ]
  const lineCount = singleRow ? 1 : undefined
  const closeExplanation = () => setExpanded(false)

  return (
    <>
      <View style={[styles.banner, !singleRow && styles.wrap, status === 'volunteerFinished' && styles.warning]}>
        <FontedText
          style={[labelStyle, styles.title]}
          numberOfLines={lineCount}
          adjustsFontSizeToFit={singleRow}
          minimumFontScale={0.85}
        >
          {t(`Mobile.subjectStatus.${status}.title`)}
        </FontedText>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded }}
          onPress={() => setExpanded(true)}
          style={[styles.explainButton, !singleRow && styles.wrapButton]}
        >
          <FontedText
            style={[labelStyle, styles.helpLabel]}
            numberOfLines={lineCount}
            adjustsFontSizeToFit={singleRow}
            minimumFontScale={0.85}
          >
            {t('Mobile.subjectStatus.why')}
          </FontedText>
        </Pressable>
      </View>
      <Modal
        isVisible={expanded}
        onBackdropPress={closeExplanation}
        onBackButtonPress={closeExplanation}
      >
        <View style={styles.dialog} accessibilityViewIsModal>
          <View style={styles.dialogHeader}>
            <FontedText accessibilityRole="header" style={styles.dialogTitle}>
              {t('Mobile.subjectStatus.why')}
            </FontedText>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel={t('classifier.close', 'Close')}
              onPress={closeExplanation}
              hitSlop={8}
            >
              <Icon name="close" color="#005D69" size={22} style={styles.closeIcon} />
            </TouchableOpacity>
          </View>
          <ScrollView contentContainerStyle={styles.explanation}>
            <FontedText style={styles.explanationText}>{t(`Mobile.subjectStatus.${status}.explanation`)}</FontedText>
            <FontedText style={styles.explanationText}>{t('Mobile.subjectStatus.suggestion')}</FontedText>
          </ScrollView>
          <View style={styles.closeButtonContainer}>
            <ButtonLarge text={t('classifier.close', 'Close')} onPress={closeExplanation} />
          </View>
        </View>
      </Modal>
    </>
  )
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#E45950',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    columnGap: 8,
    paddingVertical: 4,
  },
  wrap: {
    flexWrap: 'wrap',
  },
  warning: {
    backgroundColor: '#CC9200',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 19,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    flexShrink: 1,
    fontFamily: 'Karla-Bold',
  },
  explainButton: {
    flexShrink: 0,
    maxWidth: '46%',
    minHeight: 44,
    justifyContent: 'center',
  },
  wrapButton: {
    maxWidth: '100%',
  },
  helpLabel: {
    textAlign: 'right',
  },
  dialog: {
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    padding: 18,
    maxHeight: '80%',
  },
  dialogHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  dialogTitle: {
    flexShrink: 1,
    color: '#005D69',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.05,
    lineHeight: 21.04,
  },
  closeIcon: {
    lineHeight: 26,
    paddingBottom: 2,
  },
  explanation: {
    paddingVertical: 5,
    gap: 12,
  },
  explanationText: {
    color: '#333333',
    fontSize: 14,
  },
  closeButtonContainer: {
    width: 190,
    maxWidth: '100%',
    marginTop: 16,
    alignSelf: 'center',
  },
})

export default SubjectStatusBanner
