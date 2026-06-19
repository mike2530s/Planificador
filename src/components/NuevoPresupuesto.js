import { Pressable, Text, TextInput, View, StyleSheet } from "react-native";

const NuevoPresupuesto = ({ presupuesto, setPresupuesto, handleNuevoPresupuesto }) => {

    return (
        <View style={style.contenedor}>
            <Text style={style.label}>Agregar presupuesto</Text>
            <TextInput
                style={style.input}
                keyboardType="numeric"
                placeholder="Agrega tu presupuesto: Ej. 5000"
                placeholderTextColor="#bababa"
                value={presupuesto}
                onChangeText={val => setPresupuesto(val.replace(',', ''))}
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
        fontSize: 32,
        color: "#3b82f6",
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
        backgroundColor: '#1048A4',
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