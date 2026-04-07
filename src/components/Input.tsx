import React from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';
import { Theme } from '../theme/theme';

interface InputProps extends TextInputProps {
  label: string;
  icon: ImageSourcePropType;
  iconEnabled: boolean;
  onIconPress?: () => void;
}

export function Input({
  label,
  style,
  icon,
  iconEnabled,
  onIconPress,
  ...props
}: InputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottomWidth: 1,
        }}
      >
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={'gray'}
          {...props}
        />
        <TouchableOpacity
          activeOpacity={0.8}
          disabled={!iconEnabled}
          onPress={() => {
            if (iconEnabled && onIconPress) onIconPress();
          }}
        >
          <Image style={styles.icon} source={icon} resizeMode="contain" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  label: {
    fontSize: 18,
    fontWeight: '800',
    color: Theme.colors.black,
    marginTop: 20,
  },
  input: {
    flex: 1,
    marginTop: 10,
    backgroundColor: Theme.colors.white,
    paddingRight: 10,
    paddingVertical: 10,
    fontSize: 16,
    color: Theme.colors.black,
  },

  icon: { height: 22, width: 22 },
});
