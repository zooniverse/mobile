import React, { createContext, useContext } from 'react'
import { View } from 'react-native'

const AlignMediaToTop = createContext(false)

export function useAlignMediaToTop() {
  return useContext(AlignMediaToTop)
}

export function getContainedMediaHeight(viewport, media) {
  if (!(viewport?.width > 0 && viewport.height > 0 && media?.width > 0 && media.height > 0)) {
    return undefined
  }

  return Math.min(viewport.height, viewport.width * media.height / media.width)
}

export default function SubjectMediaFrame({ banner, style, children }) {
  return (
    <AlignMediaToTop.Provider value={Boolean(banner)}>
      <View style={style}>
        {banner}
        {children}
      </View>
    </AlignMediaToTop.Provider>
  )
}
