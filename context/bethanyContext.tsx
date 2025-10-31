import React, { createContext, useState, useContext } from "react";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";
import { grabOneProduct } from "@/shared/mock-data/ShopData/shopData";

type CartItemType = {
    cartId: number;
    id: string;
    productName: string;
    productPrice: number;
    quantity: number;
};

export type ProductType =
    | {
          productId: string;
          productName: string;
          productImage: any;
          productDescription: string;
          productPrice: number;
      }
    | undefined;

export type BethanyContextType = {
    toggleLogin: () => void;
    getUser: () => void;
    isLoggedIn: boolean;
    setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
    loggedUser: string;
    cartItems: CartItemType[];
    setCartItems: React.Dispatch<React.SetStateAction<CartItemType[]>>;
    cartLoaded: boolean;
    toggleCart: () => void;
    addToCart: (productId: string) => void;
    getCartCount: () => number;
    getCartTotal: () => number;
    cancelOrder: () => void;
    processOrder: () => void;
    removeItem: (ctId: number) => void;
    checkCart: () => void;
};

export const BethanyContext = createContext<BethanyContextType | null>(null);

export const BethanyProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [loggedUser, setLoggedUser] = useState<string>("");
    const [cartItems, setCartItems] = useState<CartItemType[]>([]);
    const [cartLoaded, setCartLoaded] = useState<boolean>(false);
    const [ctId, setCtId] = useState<number>(1);

    const toggleLogin = () => {
        if (isLoggedIn) {
            AsyncStorage.setItem("userLoggedIn", "none", () => {
                setIsLoggedIn(false);
                setLoggedUser("");
                Alert.alert("User logged out");
            });
        } else {
            router.push("/login");
        }
    };

    const getUser = () => {
        AsyncStorage.getItem("userLoggedIn", (err, result) => {
            if (result === "none") {
                console.log("No one logged in");
            } else if (result === null) {
                AsyncStorage.setItem("userLoggedIn", "none", () => {
                    console.log("Set user to NONE");
                });
            } else {
                setIsLoggedIn(true);
                setLoggedUser(result ?? "");
            }
        });
    };

    const toggleCart = () => {
        if (cartLoaded) {
            router.push("/cart");
        } else {
            Alert.alert("No items in shopping cart");
        }
    };

    const addToCart = (productId: string) => {
        const product: ProductType = grabOneProduct(productId);
        if (!product) return;

        setCtId(ctId + 1);
        setCartItems([
            ...cartItems,
            {
                cartId: ctId,
                id: product.productId,
                productName: product.productName,
                productPrice: product.productPrice,
                quantity: 1,
            },
        ]);
        setCartLoaded(true);
        console.log("Added to cart: ", cartItems);
        Alert.alert("Added to cart: ", product?.productName);
    };

    const getCartCount = () => {
        return cartItems.reduce(
            (total, cartItem: CartItemType) => total + cartItem?.quantity,
            0
        );
    };

    const getCartTotal = () => {
        return cartItems.reduce(
            (total, cartItem: CartItemType) => total + cartItem?.productPrice,
            0
        );
    };

    const cancelOrder = () => {
        setCartItems([]);
    };

    const processOrder = () => {
        let tmpTotal = Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(getCartTotal());
        Alert.alert("Order amount: ", `${tmpTotal}`);
        setCartItems([]);
    };

    const removeItem = (ctId: number) => {
        setCartItems(
            cartItems.filter(
                (cartItem: CartItemType) => cartItem.cartId !== ctId
            )
        );
    };

    const checkCart = () => {
        if (cartItems.length === 0) {
            setCartLoaded(false);
            setTimeout(() => {
                router.replace("/");
            }, 0);
        }
    };

    return (
        <BethanyContext.Provider
            value={{
                toggleLogin,
                getUser,
                isLoggedIn,
                setIsLoggedIn,
                loggedUser,
                cartItems,
                cartLoaded,
                toggleCart,
                addToCart,
                getCartCount,
                getCartTotal,
                setCartItems,
                cancelOrder,
                processOrder,
                removeItem,
                checkCart,
            }}
        >
            {children}
        </BethanyContext.Provider>
    );
};

export const useBethany = () => {
    const context = useContext(BethanyContext);
    if (!context)
        throw new Error("useBethany must be used inside BethanyProvider");
    return context;
};
