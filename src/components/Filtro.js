import { View, Text, StyleSheet } from 'react-native';
import WheelPicker from '@quidone/react-native-wheel-picker';

const Filtro = ({ filtro, setFiltro }) => {

    return (
        <View style={styles.contenedor}>
            <Text style={styles.label}>Filtrar Gastos</Text>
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
                value={filtro}
                onValueChanged={({ item }) => setFiltro(item.value)}
                itemHeight={50}
                visibleItemCount={5}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    contenedor: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        marginBottom: 20,
        marginTop: 20,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    label: {
        fontSize: 22,
        fontWeight: '900',
        color: '#64748b'
    }
});

export default Filtro;
