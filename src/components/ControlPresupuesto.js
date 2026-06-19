import { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Pressable } from "react-native";
import CircularProgress from 'react-native-circular-progress-indicator';
import { formatearCantidad } from '../helpers';

const ControlPresupuesto = ({ presupuesto, gastos, resetearApp }) => {
    const [disponible, setDisponible] = useState(0);
    const [gastado, setGastado] = useState(0);
    const [porcentaje, setPorcentaje] = useState(0);

    useEffect(() => {
        const totalGastado = gastos.reduce((total, gasto) => total + gasto.cantidad, 0);
        const totalDisponible = presupuesto - totalGastado;

        const nuevoPorcentaje = presupuesto > 0
            ? ((totalGastado / presupuesto) * 100)
            : 0;

        setDisponible(totalDisponible);
        setGastado(totalGastado);
        setPorcentaje(nuevoPorcentaje);
    }, [gastos, presupuesto]);

    return (
        <View style={styles.contenedor}>
            <View style={styles.grafica}>
                <CircularProgress
                    value={porcentaje}
                    duration={1000}
                    radius={110}
                    valueSuffix={'%'}
                    title='Gastado'
                    inActiveStrokeColor='#f5f5f5'
                    inActiveStrokeWidth={20}
                    activeStrokeColor='#3b82f6'
                    activeStrokeWidth={20}
                    titleStyle={{ fontWeight: 'bold', fontSize: 20 }}
                    titleColor='#64748b'
                />
            </View>

            <View style={styles.contenedorValores}>
                <Pressable style={styles.botonReiniciar} onPress={resetearApp}>
                    <Text style={styles.textoBotonReiniciar}>REINICIAR APP</Text>
                </Pressable>

                <Text style={styles.etiqueta}>
                    Presupuesto: <Text style={styles.valor}>{formatearCantidad(presupuesto)}</Text>
                </Text>
                <Text style={styles.etiqueta}>
                    Disponible: <Text style={styles.valor}>{formatearCantidad(disponible)}</Text>
                </Text>
                <Text style={styles.etiqueta}>
                    Gastado: <Text style={styles.valor}>{formatearCantidad(gastado)}</Text>
                </Text>
            </View>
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
        alignItems: 'center',
    },
    grafica: {
        alignItems: 'center',
        marginBottom: 40
    },
    contenedorValores: {
        width: '100%',
    },
    botonReiniciar: {
        backgroundColor: '#db2777',
        padding: 10,
        marginBottom: 30,
        borderRadius: 5,
        width: '100%'
    },
    textoBotonReiniciar: {
        textAlign: 'center',
        color: '#fff',
        fontWeight: 'bold',
        textTransform: 'uppercase'
    },
    etiqueta: {
        fontSize: 24,
        color: '#3b82f6',
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center'
    },
    valor: {
        color: '#333',
        fontWeight: 'normal'
    }
});

export default ControlPresupuesto;
