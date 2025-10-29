import { Slot, SplashScreen } from "expo-router";
import { useEffect } from "react";
import "react-native-reanimated";
import { useFonts } from "expo-font";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, StyleSheet } from "react-native";
import {
    setStatusBarBackgroundColor,
    setStatusBarStyle,
    setStatusBarTranslucent,
} from "expo-status-bar";
import Header from "@/shared/components/Header/Header";
import Footer from "@/shared/components/Footer/Footer";

import { LeagueSpartan_400Regular } from "@expo-google-fonts/league-spartan";
import {
    WorkSans_400Regular,
    WorkSans_600SemiBold,
    WorkSans_700Bold,
    WorkSans_900Black,
} from "@expo-google-fonts/work-sans";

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

        setStatusBarBackgroundColor("#36302c", false);
        setStatusBarStyle("light");
        setStatusBarTranslucent(false);
    }, [fontsLoaded]);

    if (!fontsLoaded) {
        return null;
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <Header />
                    <Slot />
                    <Footer />
                </ScrollView>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    scrollContent: {
        flexGrow: 1,
    },
});
