import { useState, useEffect } from 'react';
import { Text, View, StyleSheet } from "react-native";

const ControlPresupuesto = ({ presupuesto, gastos }) => {
    const [disponible, setDisponible] = useState(0);
    const [gastado, setGastado] = useState(0);

    useEffect(() => {
        const totalGastado = gastos.reduce((total, gasto) => total + gasto.cantidad, 0);
        const totalDisponible = presupuesto - totalGastado;

        setDisponible(totalDisponible);
        setGastado(totalGastado);
    }, [gastos, presupuesto]);

    return (
        <View style={styles.contenedor}>
            <Text style={styles.textoProximamente}>Progreso de Gastos (Próximamente)</Text>

            <View style={styles.contenedorValores}>
                <Text style={styles.etiqueta}>
                    Presupuesto: <Text style={styles.valor}>${presupuesto}</Text>
                </Text>
                <Text style={styles.etiqueta}>
                    Disponible: <Text style={styles.valor}>${disponible}</Text>
                </Text>
                <Text style={styles.etiqueta}>
                    Gastado: <Text style={styles.valor}>${gastado}</Text>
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
    textoProximamente: {
        color: '#64748b',
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center'
    },
    contenedorValores: {
        width: '100%',
        alignItems: 'center',
    },
    etiqueta: {
        fontSize: 24,
        color: '#3b82f6',
        fontWeight: 'bold',
        marginBottom: 10
    },
    valor: {
        color: '#333',
        fontWeight: 'normal'
    }
});

export default ControlPresupuesto;
