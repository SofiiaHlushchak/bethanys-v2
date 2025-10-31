import { useRouter } from "expo-router";
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    Platform,
    Image,
} from "react-native";
import smallLogo from "../../../assets/bethanys-pie-shop-logo_extra-4-black.png";
import * as WebBrowser from "expo-web-browser";

const windowDimensions = Dimensions.get("window");
const winHeight = windowDimensions.height;

const Footer = () => {
    const router = useRouter();
    const bethanyTube = () => {
        WebBrowser.openBrowserAsync("https://www.youtube.com/@pluralsight");
    };

    return (
        <View style={styles.footer}>
            <Image source={smallLogo} style={styles.smallLogoStyle} />
            <Text
                style={styles.menu}
                onPress={() => {
                    router.push("/about");
                }}
            >
                ABOUT
            </Text>
            <Text
                style={styles.menu}
                onPress={() => {
                    router.push("/news");
                }}
            >
                NEWS
            </Text>
            <Text
                style={styles.menu}
                onPress={() => {
                    router.push("/Blog");
                }}
            >
                BLOG
            </Text>
            <Text style={styles.menu} onPress={bethanyTube}>
                YOUTUBE
            </Text>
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
                top: winHeight - 70,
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
    smallLogoStyle: {
        height: 30,
        width: 30,
        ...Platform.select({
            android: {
                marginLeft: 23,
            },
            ios: {
                marginLeft: 23,
            },
            default: {
                left: "-35%",
            },
        }),
    },
});

export default Footer;
