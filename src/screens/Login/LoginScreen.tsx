import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icons from '../../assets/icons';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Theme } from '../../theme/theme';

const LoginScreen = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  const [lineNumber, setLineNumber] = useState('');
  const [lineNumberAccepted, setLineNumberAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordAccepted, setPasswordAccepted] = useState(false);

  const setLineNumberValue = (number: string) => {
    setLineNumberAccepted(number.length === 8);
    setLineNumber(number);
  };

  const setPasswordValue = (password: string) => {
    setPasswordAccepted(password.length > 0);
    setPassword(password);
  };

  return (
    <View style={[styles.container]}>
      <Input
        value={lineNumber}
        onChangeText={setLineNumberValue}
        placeholder="Enter your line number"
        label="Line number"
        maxLength={8}
        keyboardType="numeric"
        style={{
          borderColor: lineNumberAccepted ? 'green' : 'black',
        }}
        icon={lineNumberAccepted ? Icons.check : null}
        iconEnabled={false}
      />

      <Input
        value={password}
        placeholder="Enter password"
        label="Password"
        onChangeText={setPasswordValue}
        keyboardType="default"
        secureTextEntry={showPassword}
        style={{
          borderColor: passwordAccepted ? 'green' : 'black',
        }}
        iconEnabled={true}
        icon={showPassword ? Icons.hide : Icons.show}
        onIconPress={() => {
          setShowPassword(!showPassword);
        }}
      />

      <Button
        title="Login"
        style={styles.login}
        textStyle={styles.loginText}
        onPress={() => {
          Alert.alert('Logged In');
          navigation.goBack();
        }}
      />
      <Text style={styles.forgotPassword} children={'Forgot your password?'} />
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Theme.colors.background,
  },

  login: {
    marginTop: 30,
    borderRadius: 0,
    backgroundColor: Theme.colors.secondary,
  },
  loginText: { color: 'white', fontWeight: '800' },
  forgotPassword: {
    fontSize: 12,
    marginTop: 32,
    fontWeight: '800',
    textTransform: 'uppercase',
    textAlign: 'center',
    color: Theme.colors.secondary,
  },
});
