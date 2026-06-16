import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import Header from './src/components/Header';
import NuevoPresupuesto from './src/components/NuevoPresupuesto';
import ControlPresupuesto from './src/components/ControlPresupuesto';
import FormularioGasto from './src/components/FormularioGasto';

export default function App() {
  const [isValidPresupuesto, setIsValidPresupuesto] = useState(false);
  const [presupuesto, setPresupuesto] = useState('');
  const [gastos, setGastos] = useState([]);

  const handleNuevoPresupuesto = () => {
    const numeroPresupuesto = Number(presupuesto);

    if (isNaN(numeroPresupuesto) || numeroPresupuesto <= 0) {
      Alert.alert('Error', 'Presupuesto no válido');
      return;
    }

    console.log("es un prespuesto valido");
    setIsValidPresupuesto(true);
  };

  const handleGasto = gasto => {
    setGastos([...gastos, gasto]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header_}>
        <Header />
      </View>
      <View style={styles.content}>
        {isValidPresupuesto ? (
          <>
            <View style={styles.scrollArea}>
              <ControlPresupuesto presupuesto={presupuesto} gastos={gastos} />
            </View>
            <FormularioGasto handleGasto={handleGasto} />
          </>
        ) : (
          <NuevoPresupuesto
            presupuesto={presupuesto}
            setPresupuesto={setPresupuesto}
            handleNuevoPresupuesto={handleNuevoPresupuesto}
          />
        )}
      </View>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header_: {
    backgroundColor: "#3b82f6",
    width: '100%',
    paddingTop: 40,
    minHeight: 400,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: -1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 90,
  },
  scrollArea: {
    flex: 1,
  },
});
