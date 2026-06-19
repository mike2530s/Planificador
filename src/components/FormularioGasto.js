import { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, SafeAreaView, Modal } from 'react-native';
import WheelPicker from '@quidone/react-native-wheel-picker';
import { generarId } from '../helpers';

const FormularioGasto = ({ 
    modalVisible, 
    setModalVisible, 
    handleGasto, 
    gastoEditando, 
    setGastoEditando, 
    eliminarGasto 
}) => {
    const [nombre, setNombre] = useState('');
    const [cantidad, setCantidad] = useState('');
    const [categoria, setCategoria] = useState('');
    const [fecha, setFecha] = useState('');
    const [id, setId] = useState('');

    useEffect(() => {
        if(Object.keys(gastoEditando).length > 0) {
            setNombre(gastoEditando.nombre);
            setCantidad(gastoEditando.cantidad.toString());
            setCategoria(gastoEditando.categoria);
            setId(gastoEditando.id);
            setFecha(gastoEditando.fecha);
        } else {
            setNombre('');
            setCantidad('');
            setCategoria('');
            setId('');
            setFecha('');
        }
    }, [gastoEditando]);

    const agregarGasto = () => {
        if ([nombre, cantidad, categoria].includes('')) {
            Alert.alert('Error', 'Todos los campos son obligatorios');
            return;
        }

        const cantidadNumero = Number(cantidad);
        if (isNaN(cantidadNumero) || cantidadNumero <= 0) {
            Alert.alert('Error', 'Cantidad no válida');
            return;
        }

        const gasto = {
            nombre,
            cantidad: cantidadNumero,
            categoria,
            id: id ? id : generarId(),
            fecha: fecha ? fecha : Date.now()
        };

        handleGasto(gasto);

        setNombre('');
        setCantidad('');
        setCategoria('');
        setId('');
        setFecha('');
    };

    const handleCancelar = () => {
        setModalVisible(!modalVisible);
        setGastoEditando({});
    };

    return (
        <Modal
            visible={modalVisible}
            animationType="slide"
        >
            <SafeAreaView style={styles.contenedor}>
                <View style={styles.contenedorBotones}>
                    <Pressable 
                        style={[styles.btn, styles.btnCancelar]}
                        onPress={handleCancelar}
                    >
                        <Text style={styles.btnTexto}>Cancelar</Text>
                    </Pressable>

                    { !!id && (
                        <Pressable 
                            style={[styles.btn, styles.btnEliminar]}
                            onPress={() => eliminarGasto(id)}
                        >
                            <Text style={styles.btnTexto}>Eliminar</Text>
                        </Pressable>
                    )}
                </View>

                <View style={styles.formulario}>
                    <Text style={styles.titulo}>{gastoEditando.nombre ? 'Editar Gasto' : 'Nuevo Gasto'}</Text>

                    <View style={styles.campo}>
                        <Text style={styles.label}>NOMBRE GASTO</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Nombre del gasto. ej. Comida"
                            placeholderTextColor="#bababa"
                            value={nombre}
                            onChangeText={setNombre}
                        />
                    </View>

                    <View style={styles.campo}>
                        <Text style={styles.label}>CANTIDAD GASTO</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Cantidad del gasto. ej. 300"
                            placeholderTextColor="#bababa"
                            keyboardType="numeric"
                            value={cantidad}
                            onChangeText={setCantidad}
                        />
                    </View>

                    <View style={styles.campo}>
                        <Text style={styles.label}>CATEGORÍA GASTO</Text>
                        <WheelPicker
                            data={[
                                { label: '-- Seleccione --', value: '' },
                                { label: 'Ahorro', value: 'Ahorro' },
                                { label: 'Comida', value: 'Comida' },
                                { label: 'Casa', value: 'Casa' },
                                { label: 'Gastos Varios', value: 'Gastos Varios' },
                                { label: 'Ocio', value: 'Ocio' },
                                { label: 'Salud', value: 'Salud' },
                                { label: 'Suscripciones', value: 'Suscripciones' },
                            ]}
                            value={categoria}
                            onValueChanged={({ item }) => setCategoria(item.value)}
                            itemHeight={50}
                            visibleItemCount={5}
                        />
                    </View>

                    <Pressable 
                        style={styles.submitBtn}
                        onPress={agregarGasto}
                    >
                        <Text style={styles.submitBtnTexto}>
                            {gastoEditando.nombre ? 'GUARDAR CAMBIOS GASTO' : 'AGREGAR GASTO'}
                        </Text>
                    </Pressable>
                </View>
            </SafeAreaView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    contenedor: {
        backgroundColor: '#1E40AF',
        flex: 1,
        paddingBottom: 40,
    },
    contenedorBotones: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    btn: {
        padding: 15,
        flex: 1,
    },
    btnCancelar: {
        backgroundColor: '#db2777'
    },
    btnEliminar: {
        backgroundColor: '#ef4444'
    },
    btnTexto: {
        textAlign: 'center',
        textTransform: 'uppercase',
        fontWeight: 'bold',
        color: '#fff'
    },
    formulario: {
        backgroundColor: '#fff',
        borderRadius: 10,
        paddingHorizontal: 20,
        paddingVertical: 40,
        marginHorizontal: 20,
        marginTop: 20,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.37,
        shadowRadius: 7.49,
        elevation: 12,
    },
    titulo: {
        textAlign: 'center',
        fontSize: 28,
        color: '#64748b',
        fontWeight: 'bold',
        marginBottom: 30
    },
    campo: {
        marginBottom: 20
    },
    label: {
        color: '#64748b',
        textTransform: 'uppercase',
        fontWeight: 'bold',
        marginBottom: 5,
        fontSize: 16
    },
    input: {
        backgroundColor: '#f5f5f5',
        padding: 10,
        borderRadius: 10,
    },
    pickerContainer: {
        backgroundColor: '#f5f5f5',
        borderRadius: 10,
    },
    submitBtn: {
        backgroundColor: '#3b82f6',
        padding: 15,
        borderRadius: 10,
        marginTop: 10,
    },
    submitBtnTexto: {
        textAlign: 'center',
        color: '#fff',
        fontWeight: 'bold',
        textTransform: 'uppercase'
    }
});

export default FormularioGasto;
