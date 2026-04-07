import { StyleSheet } from 'react-native';
import { Theme } from '../../theme/theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Theme.colors.background,
  },
  languageConatiner: {
    alignItems: 'flex-end',
    padding: 20,
  },
  language: {
    fontSize: 20,
  },
  logo: { height: 180, width: 180, marginVertical: 10 },
  headerContainer: {
    paddingVertical: 8,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: 'black',
    marginBottom: 16,
    letterSpacing: 1,
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 18,
    letterSpacing: 1,
    color: 'black',
  },
  buttonContainer: {
    marginTop: 40,
  },
  login: {
    borderRadius: 0,
    backgroundColor: Theme.colors.secondary,
  },
  loginText: { color: 'white', fontWeight: '800' },
  register: {
    marginTop: 20,
    borderColor: Theme.colors.secondary,
    borderWidth: 1,
    borderRadius: 0,
    backgroundColor: Theme.colors.white,
  },
  registerText: { color: Theme.colors.secondary, fontWeight: '800' },
});

export default styles;
