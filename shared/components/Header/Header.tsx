import { View, Text, StyleSheet, Image } from "react-native";
import { AntDesign, Feather } from "@expo/vector-icons";

const Header = () => {
    console.log("hader");
    return (
        <View style={styles.header}>
            <Image
                source={require("../../../assets/images/main-logo.png")}
                style={styles.logoStyle}
            />
            <Text style={styles.menu}>Shop</Text>
            <Text style={styles.menu}>Contact</Text>
            <Text style={styles.menu}>Register</Text>
            <AntDesign
                name="user"
                style={styles.menu}
                size={24}
                color="white"
            />
            <Feather
                name="shopping-cart"
                style={styles.menu}
                size={24}
                color="white"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    logoStyle: { height: 30, width: 95, marginRight: 5, marginLeft: 10 },
    header: {
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#d77948",
        height: 80,
        width: "100%",
        flexDirection: "row",
    },
    menu: {
        paddingHorizontal: 25,
        color: "#ffffff",
        fontFamily: "WorkSans_700Bold",
        fontWeight: 700,
        textTransform: "uppercase",
    },
});

export default Header;
