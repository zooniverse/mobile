/**
 * Displays a single image subject in the Swiper classifier.
 * Tapping the image opens it in full screen view.
 */

import React, { useState } from 'react';
import { Image, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import SubjectLoadingIndicator from '../../common/SubjectLoadingIndicator';

const SwiperSingleImage = ({
  uri,
  onExpandButtonPressed,
  alignImageToTop,
  containerDimensions,
  imageDimensions,
}) => {
  const [loadedAspectRatio, setLoadedAspectRatio] = useState(null);
  const { naturalWidth, naturalHeight } = imageDimensions || {};
  const prefetchedAspectRatio = naturalWidth > 0 && naturalHeight > 0
    ? naturalWidth / naturalHeight
    : null;
  const aspectRatio = loadedAspectRatio ?? prefetchedAspectRatio;
  const waitingForDimensions = alignImageToTop && !aspectRatio;
  const height = alignImageToTop && aspectRatio
    ? Math.min(containerDimensions.height, containerDimensions.width / aspectRatio)
    : undefined;

  return (
    <>
      <TouchableWithoutFeedback
        style={styles.container}
        disabled={waitingForDimensions}
        onPress={() => onExpandButtonPressed(uri)}
      >
        <Image
          style={[
            styles.image,
            styles.imageShadow,
            height && { flex: 0, width: containerDimensions.width, height },
            waitingForDimensions && styles.hiddenImage,
          ]}
          source={{ uri }}
          onLoad={({ nativeEvent: { source } }) => {
            if (source?.width > 0 && source.height > 0) {
              setLoadedAspectRatio(source.width / source.height);
            }
          }}
          resizeMethod="resize"
          resizeMode="contain"
        />
      </TouchableWithoutFeedback>
      {waitingForDimensions && (
        <View pointerEvents="none" style={styles.placeholder}>
          <SubjectLoadingIndicator />
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderWidth: 0,
  },
  image: {
    flex: 1,
  },
  hiddenImage: {
    opacity: 0,
  },
  placeholder: {
    ...StyleSheet.absoluteFillObject,
  },
  imageShadow: {
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});

export default SwiperSingleImage;
