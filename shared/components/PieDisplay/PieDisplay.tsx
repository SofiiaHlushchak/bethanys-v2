import { ProductType, useBethany } from "@/context/bethanyContext";
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    Platform,
    Image,
    ImageProps,
} from "react-native";

const windowDimensions = Dimensions.get("window");
const windWidth = windowDimensions.width - 700 / 3;
const computerImagesWidth = windWidth / 2;

const computerImagesHeight = computerImagesWidth - 215;

const PieDisplay = ({
    pieImage,
    product,
    prodId,
}: {
    pieImage: ImageProps;
    product: string;
    prodId: string;
}) => {
    const { addToCart } = useBethany();

    return (
        <View style={styles.container}>
            <Image source={pieImage} style={styles.pieStyle} />

            <View style={styles.addButton}>
                <Text
                    style={styles.addText}
                    onPress={() => {
                        addToCart(prodId);
                    }}
                >
                    + Add to Cart
                </Text>
            </View>
            <View style={styles.product}>
                <Text style={styles.textProduct}>{product}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignSelf: "flex-start",
    },
    pieStyle: {
        resizeMode: "contain",
        ...Platform.select({
            android: {
                height: windWidth,
                width: windWidth,
                paddingHorizontal: 10,
            },
            ios: {
                height: windWidth,
                width: windWidth,
                paddingHorizontal: 10,
            },
            default: {
                height: computerImagesHeight,
                width: computerImagesWidth,
            },
        }),
    },
    addButton: {
        backgroundColor: "#ffcec7",
        top: "-15%",
    },
    addText: {
        textAlign: "center",
        fontFamily: "WorkSans_900Black",
        fontWeight: 900,
        ...Platform.select({
            android: {
                fontSize: 10,
            },
            ios: {
                fontSize: 10,
            },
            default: {
                fontSize: 20,
            },
        }),
    },
    product: {
        top: "-12%",
    },
    textProduct: {
        textAlign: "center",
        fontFamily: "WorkSans_900Black",
        fontWeight: 900,
        fontSize: 16,
        textTransform: "uppercase",
    },
});

export default PieDisplay;
