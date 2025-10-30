import React, { createContext, useState, useContext } from "react";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";

type BethanyContextType = {
    toggleLogin: () => void;
    getUser: () => void;
    isLoggedIn: boolean;
    setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
    loggedUser: string;
};

export const BethanyContext = createContext<BethanyContextType | null>(null);

export const BethanyProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loggedUser, setLoggedUser] = useState("");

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

    return (
        <BethanyContext.Provider
            value={{
                toggleLogin,
                getUser,
                isLoggedIn,
                setIsLoggedIn,
                loggedUser,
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
