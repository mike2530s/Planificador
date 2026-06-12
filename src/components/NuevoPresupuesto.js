import { useState } from "react";
import { Pressable, Text, TextInput, View, StyleSheet, Alert } from "react-native";

const NuevoPresupuesto = () => {
    const [presupuesto, Setpresupuesto] = useState();

    const handleNuevoPresupuesto = () => {
        // Convertir presupuesto a número
        const numeroPresupuesto = Number(presupuesto);

        // presupuesto > 0
        if (isNaN(numeroPresupuesto) || numeroPresupuesto <= 0) {
            Alert.alert('Error', 'Presupuesto no válido');
            return;
        }

        // consola es un presupuesto valido
        console.log("es un prespuesto valido");
        
        // Alert mandalar una alerta donde es presupuesto valido
        Alert.alert('Éxito', 'presupuesto valido');
    };

    return (
        <View style={style.contenedor}>
            <Text style={style.label}>Agregar presupuesto</Text>
            <TextInput
                style={style.input}
                keyboardType="numeric"
                placeholder="Agrega tu presupuesto: Ej. 5000"
                placeholderTextColor="#bababa"
                value={presupuesto}
                onChangeText={Setpresupuesto}
            />
            <Pressable style={style.boton} onPressOut={handleNuevoPresupuesto}>
                <Text style={style.btnText}>Agregar Presupuesto</Text>
            </Pressable>
        </View>
    );
};

const style = StyleSheet.create({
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
    },
    label: {
        textAlign: 'center',
        fontSize: 40,
        color: "#1048A4", // El mismo azul del fondo general
        marginBottom: 10
    },
    input: {
        backgroundColor: "#f5f5f5",
        padding: 10,
        borderRadius: 10,
        textAlign: "center",
        marginTop: 30,
    },
    boton: {
        marginTop: 30,
        backgroundColor: '#0A2E6B', // Azul aún más oscuro para resaltar
        padding: 10,
        borderRadius: 10,
    },
    btnText: {
        color: '#fff',
        textTransform: 'uppercase',
        fontWeight: 'bold',
        textAlign: 'center'
    }
});

export default NuevoPresupuesto;