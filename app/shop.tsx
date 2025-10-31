import { StyleSheet, Text, Platform, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import { grabAllProducts } from "@/shared/mock-data/ShopData/shopData";
import ShopItem from "@/shared/components/ShopItem/shopItem";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ProductType = {
    productId: string;
    productName: string;
    productImage: any;
    productDescription: string;
    productPrice: number;
};

const Shop = () => {
    const insets = useSafeAreaInsets();
    const [allProducts, setAllProducts] = useState<ProductType[]>([]);

    useEffect(() => {
        setAllProducts(grabAllProducts());
        console.log(grabAllProducts());
    }, []);

    return (
        <ScrollView
            style={{ paddingBottom: insets.bottom, backgroundColor: "white" }}
        >
            <Text style={styles.pageTitle}>SHOP</Text>
            {allProducts.map((item) => (
                <ShopItem key={item.productId} {...item} />
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    pageTitle: {
        textAlign: "center",
        fontFamily: "WorkSans-Regular",
        fontWeight: "800",
        ...Platform.select({
            android: {
                fontSize: 26,
                paddingBottom: 10,
            },
            ios: {
                fontSize: 26,
                paddingBottom: 10,
            },
            default: {
                fontSize: 32,
                paddingBottom: 20,
            },
        }),
    },
});

export default Shop;
