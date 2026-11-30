
import { 
  StyleSheet, View, Text, Image, 
  TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform 
} from 'react-native';
import { CustomInput } from '../components/CustomInput';

export default function LoginScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.background}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        {/* Logo Section */}
        <View style={styles.logoContainer}>
          <Image 
            source={require('./assets/logo_sage.png')} 
            style={styles.logo} 
            resizeMode="contain" 
          />
          <Text style={styles.brandName}>SAGE</Text>
        </View>

        {/* Form Section */}
        <View style={styles.formContainer}>
          <CustomInput icon="person-outline" placeholder="E-mail" />
          <CustomInput icon="lock-closed-outline" placeholder="Senha" secureTextEntry />
          
          <TouchableOpacity>
            <Text style={styles.forgotPass}>Esqueceu sua senha?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnPrimary}>
            <Text style={styles.btnText}>Confirmar</Text>
          </TouchableOpacity>
        </View>

        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#B8A15B',
  },
  container: {
    flex: 1,
    paddingHorizontal: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 50,
  },
  logo: {
    width: 80,
    height: 80,
  },
  brandName: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#062006',
    marginLeft: 10,
  },
  formContainer: {
    width: '100%',
    alignItems: 'center',
  },
  forgotPass: {
    color: '#333',
    marginVertical: 10,
    fontSize: 14,
  },
  btnPrimary: {
    backgroundColor: '#062006',
    width: '100%',
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  btnText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  backButton: {
    position: 'absolute',
    bottom: 40,
    left: 30,
  }
});