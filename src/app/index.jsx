import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FokusButton } from "../../components/FokusButton";

export default function Index() {

  const router  = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require('../../assets/images/logo-fokus.png')}
      />
      <View style={styles.inner}>
        <Text style={styles.title}>
          Otimize sua{'\n'} produtuvidade,{'\n'}
          <Text style={styles.bold}>
            mergulhe no que {'\n'}importa
          </Text>
        </Text>
        <Image
          source={require('../../assets/images/home.png')}
        //style={styles.imageMain}
        />
        <FokusButton
          title={'Quero Iniciar!'}
          onPress={() => router.navigate('/pomodoro')}
        />
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Projeto fictício e sem fins comerciais.
        </Text>
        <Text style={styles.footerText}>
          Desenvolvido por Alura.
        </Text>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#021123",
    gap: 40,
  },
  inner: {
    gap: 17,
  },
  title: {
    color: '#FFF',
    textAlign: 'center',
    fontSize: 26,
  },
  bold: {
    fontWeight: 'bold',
  },
  imageMain: {
    width: '100%',
    resizeMode: 'contain',
    height: undefined,
    aspectRatio: 636 / 533,
  },
  footer: {
    width: '80%',
  },
  footerText: {
    fontSize: 12.5,
    color: '#98A0AB',
    textAlign: 'center',
  }

});