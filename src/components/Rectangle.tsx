
import { StyleSheet, View } from "react-native";

export default function Rectangle({ children }: { children: React.ReactNode }) {
    return (
        <View style={styles.rectangle}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    rectangle: {
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    }
});
