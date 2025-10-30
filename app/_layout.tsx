import { Slot, SplashScreen } from "expo-router";
import { useEffect } from "react";
import "react-native-reanimated";
import { useFonts } from "expo-font";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import Header from "@/shared/components/Header/Header";
import Footer from "@/shared/components/Footer/Footer";

import { LeagueSpartan_400Regular } from "@expo-google-fonts/league-spartan";
import {
    WorkSans_400Regular,
    WorkSans_600SemiBold,
    WorkSans_700Bold,
    WorkSans_900Black,
} from "@expo-google-fonts/work-sans";
import { BethanyProvider } from "../context/bethanyContext";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
    const [fontsLoaded] = useFonts({
        LeagueSpartan_400Regular,
        WorkSans_400Regular,
        WorkSans_600SemiBold,
        WorkSans_700Bold,
        WorkSans_900Black,
    });

    useEffect(() => {
        if (fontsLoaded) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    if (!fontsLoaded) {
        return null;
    }

    return (
        <BethanyProvider>
            <SafeAreaProvider>
                <StatusBar
                    style="dark"
                    backgroundColor="#d77948"
                    translucent={false}
                />
                <SafeAreaView style={{ flex: 1, backgroundColor: "#d77948" }}>
                    <Header />
                    <Slot />
                    <Footer />
                </SafeAreaView>
            </SafeAreaProvider>
        </BethanyProvider>
    );
}
