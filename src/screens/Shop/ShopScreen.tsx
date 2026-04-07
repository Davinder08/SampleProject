import React from 'react';
import { Text, View } from 'react-native';
import { Theme } from '../../theme/theme';

const ShopScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ffffff',
      }}
    >
      <Text
        style={{
          fontSize: 24,
          fontWeight: 'bold',
          color: Theme.colors.primary,
        }}
      >
        Shopping Screen
      </Text>
      <Text
        style={{
          fontSize: 16,
          color: Theme.colors.secondary,
          marginTop: 8,
        }}
      >
        Welcome to your Shopping!!!
      </Text>
    </View>
  );
};

export default ShopScreen;
