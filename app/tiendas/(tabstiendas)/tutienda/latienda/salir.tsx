import { Button, StyleSheet, Text, ToastAndroid, View } from "react-native";
import { useSession } from "../../../../../ctx";
import { salir } from "@/api/auth";

export default function Salir() {
    const { signOut } = useSession();

    const saliendo = async () => {

        const resultado = await salir();
        if (resultado.status !== "error") {
            ToastAndroid.show("Exito = " + resultado.message, ToastAndroid.LONG);
            signOut()
        } else {
            ToastAndroid.show("Error = " + resultado.message, ToastAndroid.LONG);
        }

    }

    return (
        <View
            style={styles.container}
        >
            <Button title="Sign Out" onPress={() => saliendo()} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    }
});