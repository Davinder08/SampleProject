import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  TouchableOpacityProps,
} from 'react-native';
import { Theme } from '../theme/theme';
import { StyleProp } from 'react-native/types_generated/index';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
}

interface Button extends ButtonProps {
  textStyle: StyleProp<Text>;
}

export function Button({ title, style, textStyle, ...props }: Button) {
  return (
    <TouchableOpacity style={[styles.button, style]} {...props}>
      <Text style={[styles.buttonText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Theme.colors.primary,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
