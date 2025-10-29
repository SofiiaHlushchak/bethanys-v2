import PieDisplay from "@/shared/components/PieDisplay/PieDisplay";
import {
    Text,
    View,
    StyleSheet,
    Platform,
    Image,
    ScrollView,
} from "react-native";

const Home = () => {
    const pieA = require("../assets/images/caramel.jpg");
    const pieB = require("../assets/images/chocolate.jpg");
    const pieC = require("../assets/images/pistache.jpg");
    return (
        <View style={styles.container}>
            <Image
                source={require("../assets/images/carousel1.jpg")}
                style={styles.heroStyle}
            />
            <Image
                source={require("../assets/images/logo.png")}
                style={styles.logoMarkStyle}
            />
            <Text style={styles.pageTitle}>Pies of the week</Text>
            <Text style={styles.pageText}>
                Enjoy a weekly selection of our favorite pies
            </Text>
            <View style={styles.pieRow}>
                <PieDisplay
                    pieImage={pieA}
                    product="Caramel Popcorn Cheese Cake"
                />
                <PieDisplay pieImage={pieB} product="Chocolate Cheese Cake" />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { paddingBottom: 200 },
    heroStyle: {
        width: "100%",
        ...Platform.select({
            android: {
                height: 200,
            },
            ios: {
                height: 200,
            },
            default: {
                height: 400,
            },
        }),
    },
    logoMarkStyle: {
        height: 120,
        width: 100,
        alignSelf: "center",
        ...Platform.select({
            android: {
                top: "-10%",
            },
            ios: {
                top: "-10%",
            },
            default: {
                top: "-3%",
            },
        }),
    },
    pageTitle: {
        textAlign: "center",
        fontFamily: "WorkSans_900Black",
        fontWeight: 900,
        fontSize: 20,
        ...Platform.select({
            android: {
                top: "-8%",
            },
            ios: {
                top: "-8%",
            },
            default: {
                top: "-1%",
            },
        }),
    },
    pageText: {
        textAlign: "center",
        fontFamily: "WorkSans_600SemiBold",
        fontWeight: 600,
        fontSize: 16,
        ...Platform.select({
            android: {
                top: "-8%",
            },
            ios: {
                top: "-8%",
            },
            default: {
                top: "-1%",
            },
        }),
    },
    pieRow: {
        flexDirection: "row",
        ...Platform.select({
            android: {
                justifyContent: "space-between",
                marginHorizontal: 15,
            },
            ios: {
                justifyContent: "space-between",
                marginHorizontal: 15,
            },
            default: {
                justifyContent: "space-evenly",
                marginHorizontal: 15,
            },
        }),
    },
});

export default Home;
