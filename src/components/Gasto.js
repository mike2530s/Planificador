import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { diccionarioIconos, formatearCantidad, formatearFecha } from '../helpers';

const Gasto = ({ gasto, setModalVisible, setGastoEditando }) => {
    const { categoria, nombre, cantidad, id, fecha } = gasto;

    const handleAccion = () => {
        setModalVisible(true);
        setGastoEditando(gasto);
    };

    return (
        <Pressable onPress={handleAccion}>
            <View style={styles.contenedor}>
                <View style={styles.contenido}>
                    <View style={styles.contenedorImagen}>
                        <Image
                            style={styles.imagen}
                            source={diccionarioIconos[categoria]}
                            resizeMode="contain"
                        />
                    </View>
                    <View style={styles.contenedorTexto}>
                        <Text style={styles.categoria}>{categoria}</Text>
                        <Text style={styles.nombre}>{nombre}</Text>
                        <Text style={styles.fecha}>
                            {formatearFecha(fecha)}
                        </Text>
                    </View>
                </View>
                <Text style={styles.cantidad}>{formatearCantidad(cantidad)}</Text>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    contenedor: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    contenido: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1
    },
    contenedorImagen: {
        marginRight: 20
    },
    imagen: {
        width: 80,
        height: 80
    },
    contenedorTexto: {
        flex: 1
    },
    categoria: {
        color: '#94a3b8',
        fontSize: 16,
        fontWeight: '700',
        textTransform: 'uppercase',
        marginBottom: 5
    },
    nombre: {
        fontSize: 22,
        color: '#64748b',
        marginBottom: 5
    },
    fecha: {
        fontWeight: '700',
        color: '#db2777'
    },
    cantidad: {
        fontSize: 20,
        fontWeight: '700'
    }
});

export default Gasto;
