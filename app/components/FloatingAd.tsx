//FloatingAd.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads'; // comment for expo use

export default function FloatingAd() {
  return (
    <View style={styles.container}>
      <BannerAd
        unitId="ca-app-pub-2196662483501114/8289209667"
        size={BannerAdSize.BANNER}
      />
    </View>
  );

}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
  },
  webview: {
    width: '95%',
    height: 50,
    backgroundColor: 'transparent',
  },
});
