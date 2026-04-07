import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Alert, Image, Text, View } from 'react-native';
import Images from '../../assets/images';
import { Button } from '../../components/Button';
import styles from './styles';

const MainScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={[styles.container]}>
      <View style={styles.languageConatiner}>
        <Text style={styles.language}>عربي</Text>
      </View>
      <Image style={styles.logo} source={Images.logo} resizeMode="contain" />

      <View style={styles.headerContainer}>
        <Text style={styles.title}>{`Welcome to \nmystc BH`}</Text>
        <Text style={styles.subtitle}>
          Manage your lines and get exclusive offers wherever you go.
        </Text>
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="Log In"
          style={styles.login}
          textStyle={styles.loginText}
          onPress={() => navigation.navigate('LoginScreen')}
        />
        <Button
          title="Register"
          style={styles.register}
          textStyle={styles.registerText}
          onPress={() => Alert.alert('Register Called')}
        />
      </View>
    </View>
  );
};

export default MainScreen;
