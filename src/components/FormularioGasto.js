import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';

const FormularioGasto = ({ handleGasto }) => {
    const [nombre, setNombre] = useState('');
    const [cantidad, setCantidad] = useState('');

    const agregarGasto = () => {
        if ([nombre, cantidad].includes('')) {
            Alert.alert('Error', 'Todos los campos son obligatorios');
            return;
        }

        const cantidadNumero = Number(cantidad);
        if (isNaN(cantidadNumero) || cantidadNumero <= 0) {
            Alert.alert('Error', 'Cantidad no válida');
            return;
        }

        // Llamar a handleGasto
        handleGasto({
            nombre,
            cantidad: cantidadNumero,
            id: Date.now().toString()
        });

        // Limpiar campos
        setNombre('');
        setCantidad('');
    };

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Nuevo Gasto</Text>

            <View style={styles.campo}>
                <Text style={styles.label}>NOMBRE GASTO</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ej. Comida, Transporte, Ropa"
                    placeholderTextColor="#bababa"
                    value={nombre}
                    onChangeText={setNombre}
                />
            </View>

            <View style={styles.campo}>
                <Text style={styles.label}>CANTIDAD GASTO</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ej. 300"
                    placeholderTextColor="#bababa"
                    keyboardType="numeric"
                    value={cantidad}
                    onChangeText={setCantidad}
                />
            </View>

            <Pressable style={styles.boton} onPress={agregarGasto}>
                <Text style={styles.btnText}>Agregar Gasto</Text>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    contenedor: {
        backgroundColor: '#fff',
        borderRadius: 10,
        paddingHorizontal: 20,
        paddingVertical: 40,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.37,
        shadowRadius: 7.49,
        elevation: 12,
        marginTop: 20,
        marginBottom: 0,
    },
    titulo: {
        textAlign: 'center',
        fontSize: 28,
        color: '#3b82f6',
        fontWeight: 'bold',
        marginBottom: 30
    },
    campo: {
        marginBottom: 20
    },
    label: {
        color: '#3b82f6',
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
    boton: {
        backgroundColor: '#0A2E6B',
        padding: 15,
        borderRadius: 10,
        marginTop: 10,
    },
    btnText: {
        textAlign: 'center',
        color: '#fff',
        fontWeight: 'bold',
        textTransform: 'uppercase'
    }
});

export default FormularioGasto;
