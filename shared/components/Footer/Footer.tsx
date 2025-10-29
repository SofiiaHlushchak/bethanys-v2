import { View, Text, StyleSheet, Dimensions, Platform } from "react-native";

const windowDimensions = Dimensions.get("window");
const winHeight = windowDimensions.height;
const Footer = () => {
    return (
        <View style={styles.footer}>
            <Text style={styles.menu}>about</Text>
            <Text style={styles.menu}>news</Text>
            <Text style={styles.menu}>blog</Text>
            <Text style={styles.menu}>youtube</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    footer: {
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#d77948",
        height: 50,
        width: "100%",
        flexDirection: "row",
        ...Platform.select({
            android: {
                position: "absolute",
                top: winHeight - 50,
            },
            ios: {
                position: "absolute",
                top: winHeight - 50,
            },
            default: {
                position: "relative",
                bottom: 0,
            },
        }),
    },
    menu: {
        paddingHorizontal: 8,
        color: "#ffffff",
        fontFamily: "WorkSans_700Bold",
        fontWeight: 700,
        textTransform: "uppercase",
    },
});

export default Footer;
