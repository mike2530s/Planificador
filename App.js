import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from './src/components/Header';
import NuevoPresupuesto from './src/components/NuevoPresupuesto';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header_}>
        <Header />
      </View>
      <View style={styles.content}>
        <NuevoPresupuesto />
      </View>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1048A4', // El color que antes era del botón
  },
  header_: {
    backgroundColor: "#1048A4", // El mismo azul para el header
    width: '100%',
    paddingTop: 20,
    paddingBottom: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: -30, // Para que la tarjeta se superponga un poco al header, similar a la foto
  }
});
