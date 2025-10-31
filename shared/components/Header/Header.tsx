import {
    StyleSheet,
    View,
    Image,
    Text,
    TouchableWithoutFeedback,
    Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { AntDesign, Feather, FontAwesome } from "@expo/vector-icons";
import { useBethany } from "@/context/bethanyContext";
import Logo from "../../../assets/bethanys-pie-shop-logo_horiz-white.png";

const Header = () => {
    const router = useRouter();
    const {
        toggleLogin,
        getUser,
        isLoggedIn,
        toggleCart,
        cartLoaded,
        getCartCount,
    } = useBethany();

    useEffect(() => {
        console.log("getUser function running");
        getUser();
    }, [isLoggedIn]);

    let display = isLoggedIn ? (
        <FontAwesome name="user-circle-o" size={24} color="black" />
    ) : (
        <AntDesign style={styles.menu} name="user" size={24} color="white" />
    );

    let cartDisplay = cartLoaded ? (
        <Feather name="shopping-cart" size={24} color="black" />
    ) : (
        <Feather name="shopping-cart" size={24} color="white" />
    );

    return (
        <View style={styles.header}>
            <TouchableWithoutFeedback
                onPress={() => {
                    router.replace("/");
                }}
            >
                <Image source={Logo} style={styles.logoStyle} />
            </TouchableWithoutFeedback>
            <Text
                style={styles.menu}
                onPress={() => {
                    router.push("/shop");
                }}
            >
                Shop
            </Text>
            <Text
                style={styles.menu}
                onPress={() => {
                    router.push("/contact");
                }}
            >
                Contact
            </Text>
            <Text
                style={styles.menu}
                onPress={() => {
                    router.push("/register");
                }}
            >
                Register
            </Text>
            <Text style={styles.menu} onPress={toggleLogin}>
                {display}
            </Text>
            <Text style={styles.menu} onPress={toggleCart}>
                {cartDisplay}
                {getCartCount()}
            </Text>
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
        color: "#ffffff",
        fontFamily: "WorkSans_700Bold",
        fontWeight: 700,
        textTransform: "uppercase",
        ...Platform.select({
            ios: { paddingHorizontal: 10 },
            android: { paddingHorizontal: 10 },
            default: {
                paddingHorizontal: 25,
            },
        }),
    },
});

export default Header;
