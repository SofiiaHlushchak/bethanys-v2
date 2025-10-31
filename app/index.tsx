import PieDisplay from "@/shared/components/PieDisplay/PieDisplay";
import {
    Text,
    View,
    StyleSheet,
    Platform,
    Image,
    ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Home = () => {
    const pieA = require("../assets/shutterstock_583548499.jpg");
    const pieB = require("../assets/shutterstock_710266606.jpg");
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            style={{
                paddingBottom: insets.bottom + 30,
                backgroundColor: "white",
            }}
        >
            <Image
                source={require("../assets/shutterstock_682604449.jpg")}
                style={styles.heroStyle}
            />
            <Image
                source={require("../assets/bethanys-pie-shop-logo_logomark.png")}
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
                    prodId="CP-01"
                />
                <PieDisplay
                    pieImage={pieB}
                    product="Chocolate Cheese Cake"
                    prodId="CP-02"
                />
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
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
        flexWrap: "wrap",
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
