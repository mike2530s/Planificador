import { View, Text, StyleSheet } from "react-native";
const Header = () => {
    return (
        <View>
            <Text style={styles.texto}>Planificador</Text>
        </View>
    )
}
const styles = StyleSheet.create({
    texto: {
        textAlign: 'center',
        fontSize: 30,
        color: '#fff',
        textTransform: 'uppercase',
        fontWeight: 'bold',
        paddingTop: 20
    }
})
export default Header;