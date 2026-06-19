import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Alert, Pressable, Image, ScrollView, Text } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { useState } from 'react';
import Header from './src/components/Header';
import NuevoPresupuesto from './src/components/NuevoPresupuesto';
import ControlPresupuesto from './src/components/ControlPresupuesto';
import FormularioGasto from './src/components/FormularioGasto';
import Gasto from './src/components/Gasto';
import Filtro from './src/components/Filtro';

export default function App() {
  const [isValidPresupuesto, setIsValidPresupuesto] = useState(false);
  const [presupuesto, setPresupuesto] = useState('');
  const [gastos, setGastos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [gastoEditando, setGastoEditando] = useState({});
  const [filtro, setFiltro] = useState('');

  const handleNuevoPresupuesto = () => {
    const sanitized = presupuesto.replace(/[,.\s]/g, '');
    const numeroPresupuesto = Number(sanitized);

    if (isNaN(numeroPresupuesto) || numeroPresupuesto <= 0) {
      Alert.alert('Error', 'El presupuesto no puede ser 0 o menor');
      return;
    }

    setPresupuesto(numeroPresupuesto);
    setIsValidPresupuesto(true);
  };

  const handleGasto = gasto => {
    if(gasto.id && gastos.some(g => g.id === gasto.id)) {
        // Editar
        const gastosActualizados = gastos.map( gastoState => gastoState.id === gasto.id ? gasto : gastoState );
        setGastos(gastosActualizados);
    } else {
        // Nuevo Gasto
        setGastos([...gastos, gasto]);
    }

    setModalVisible(!modalVisible);
  };

  const eliminarGasto = id => {
    Alert.alert(
      '¿Deseas eliminar este gasto?',
      'Un gasto eliminado no se puede recuperar',
      [
        { text: 'No', style: 'cancel' },
        { text: 'Si, Eliminar', onPress: () => {
            const gastosActualizados = gastos.filter( gastoState => gastoState.id !== id );
            setGastos(gastosActualizados);
            setModalVisible(!modalVisible);
            setGastoEditando({});
        }}
      ]
    );
  };

  const resetearApp = () => {
      Alert.alert(
          '¿Deseas reiniciar la app?',
          'Esto eliminará presupuesto y gastos',
          [
              { text: 'No', style: 'cancel' },
              { text: 'Si, Eliminar', onPress: () => {
                  setPresupuesto('');
                  setGastos([]);
                  setIsValidPresupuesto(false);
                  setGastoEditando({});
                  setFiltro('');
                  setModalVisible(false);
              }}
          ]
      );
  }

  const gastosFiltrados = filtro ? gastos.filter( gasto => gasto.categoria === filtro ) : gastos;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.headerBg}>
          <Header />
        </View>
        <View style={styles.content}>
          {isValidPresupuesto ? (
            <>
              <ScrollView style={styles.scrollArea}>
                <ControlPresupuesto 
                  presupuesto={presupuesto} 
                  gastos={gastos} 
                  resetearApp={resetearApp}
                />

                {gastos.length > 0 && (
                  <Filtro 
                      filtro={filtro}
                      setFiltro={setFiltro}
                  />
                )}
                
                <View style={styles.listadoGastos}>
                    <Text style={styles.tituloGastos}>
                      {gastosFiltrados.length === 0 ? 'No Hay Gastos' : 'Gastos'}
                    </Text>

                    {gastosFiltrados.map(gasto => (
                        <Gasto
                            key={gasto.id}
                            gasto={gasto}
                            setModalVisible={setModalVisible}
                            setGastoEditando={setGastoEditando}
                        />
                    ))}
                </View>
              </ScrollView>
              
              <FormularioGasto 
                  modalVisible={modalVisible}
                  setModalVisible={setModalVisible}
                  handleGasto={handleGasto}
                  gastoEditando={gastoEditando}
                  setGastoEditando={setGastoEditando}
                  eliminarGasto={eliminarGasto}
              />

              <Pressable
                  style={styles.pressableIconoNuevo}
                  onPress={() => {
                      setModalVisible(true);
                      setGastoEditando({});
                  }}
              >
                  <Image
                      style={styles.imagenNuevoGasto}
                      source={require('./img/img/nuevo-gasto.png')}
                      resizeMode="contain"
                  />
              </Pressable>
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
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  headerBg: {
    backgroundColor: "#3b82f6",
    paddingBottom: 60,
  },
  content: {
    flex: 1,
    marginTop: -40,
    paddingHorizontal: 20,
  },
  scrollArea: {
    flex: 1,
  },
  listadoGastos: {
      marginTop: 20,
      paddingBottom: 100
  },
  tituloGastos: {
      color: '#64748b',
      fontSize: 28,
      textAlign: 'center',
      fontWeight: '700',
      marginBottom: 20
  },
  pressableIconoNuevo: {
      position: 'absolute',
      bottom: 48,
      right: 10,
      width: 60,
      height: 60,
  },
  imagenNuevoGasto: {
      width: 60,
      height: 60,
  }
});
