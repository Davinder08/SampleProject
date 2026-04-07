import React from 'react';
import { Text, View } from 'react-native';
import { Theme } from '../../theme/theme';

const MoreScreen = () => {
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
        More Screen
      </Text>
    </View>
  );
};

export default MoreScreen;
