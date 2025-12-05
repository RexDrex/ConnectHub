import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { LogOut, Settings } from "lucide-react-native";
import { Image } from "expo-image";
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
} from "@expo-google-fonts/montserrat";
import { PlusJakartaSans_600SemiBold } from "@expo-google-fonts/plus-jakarta-sans";
import { useRouter } from "expo-router";
import { useTheme } from "../../../components/theme/useTheme";
import { useUserStore } from "../../../store/userStore";

export default function Profile() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const user = useUserStore((state) => state.user);
  const logout = useUserStore((state) => state.logout);

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
    PlusJakartaSans_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          logout();
          router.replace("/auth/login");
        },
      },
    ]);
  };

  if (!user) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: 40,
        }}
      >
        <StatusBar style={isDark ? "light" : "dark"} />
        <Text
          style={{
            fontFamily: "Montserrat_700Bold",
            fontSize: 24,
            color: colors.primaryText,
            marginBottom: 12,
            textAlign: "center",
          }}
        >
          Welcome to ConnectSimple
        </Text>
        <Text
          style={{
            fontFamily: "Montserrat_400Regular",
            fontSize: 16,
            color: colors.secondaryText,
            textAlign: "center",
            marginBottom: 32,
          }}
        >
          Sign in to view your profile
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/auth/login")}
          style={{
            backgroundColor: colors.accent,
            paddingHorizontal: 32,
            paddingVertical: 16,
            borderRadius: 24,
          }}
        >
          <Text
            style={{
              fontFamily: "Montserrat_600SemiBold",
              fontSize: 16,
              color: "white",
            }}
          >
            Sign In
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push("/auth/register")}
          style={{
            marginTop: 16,
          }}
        >
          <Text
            style={{
              fontFamily: "Montserrat_600SemiBold",
              fontSize: 16,
              color: colors.accent,
            }}
          >
            Create Account
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style={isDark ? "light" : "dark"} />

      <View
        style={{
          paddingTop: insets.top + 20,
          paddingBottom: 20,
          paddingHorizontal: 20,
          backgroundColor: colors.background,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text
            style={{
              fontFamily: "Montserrat_700Bold",
              fontSize: 32,
              color: colors.primaryText,
            }}
          >
            Profile
          </Text>
          <TouchableOpacity
            onPress={handleLogout}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: colors.searchBackground,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <LogOut size={20} color={colors.accent} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: insets.bottom + 80,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ alignItems: "center", marginBottom: 32 }}>
          {user.profile_pic_url ? (
            <Image
              source={user.profile_pic_url}
              style={{ width: 120, height: 120, borderRadius: 60 }}
              contentFit="cover"
            />
          ) : (
            <View
              style={{
                width: 120,
                height: 120,
                borderRadius: 60,
                backgroundColor: colors.accent,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  fontFamily: "Montserrat_700Bold",
                  fontSize: 48,
                  color: "white",
                }}
              >
                {user.username?.[0]?.toUpperCase()}
              </Text>
            </View>
          )}

          <Text
            style={{
              fontFamily: "PlusJakartaSans_600SemiBold",
              fontSize: 24,
              color: colors.primaryText,
              marginTop: 16,
            }}
          >
            {user.username}
          </Text>

          {user.bio && (
            <Text
              style={{
                fontFamily: "Montserrat_400Regular",
                fontSize: 16,
                color: colors.secondaryText,
                textAlign: "center",
                marginTop: 8,
              }}
            >
              {user.bio}
            </Text>
          )}

          <Text
            style={{
              fontFamily: "Montserrat_400Regular",
              fontSize: 14,
              color: colors.tertiaryText,
              marginTop: 8,
            }}
          >
            {user.email}
          </Text>
        </View>

        <View
          style={{
            backgroundColor: colors.cardBackground,
            borderRadius: 20,
            padding: 20,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <Text
            style={{
              fontFamily: "PlusJakartaSans_600SemiBold",
              fontSize: 18,
              color: colors.primaryText,
              marginBottom: 16,
            }}
          >
            About ConnectSimple
          </Text>
          <Text
            style={{
              fontFamily: "Montserrat_400Regular",
              fontSize: 14,
              color: colors.secondaryText,
              lineHeight: 22,
            }}
          >
            A minimalist social media platform focused on meaningful connections
            without algorithmic manipulation. Share authentic moments through
            text and images, follow real relationships, and communicate via
            direct messaging.
          </Text>
        </View>

        <TouchableOpacity
          style={{
            backgroundColor: colors.cardBackground,
            borderRadius: 20,
            padding: 20,
            marginTop: 16,
            borderWidth: 1,
            borderColor: colors.border,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Settings size={24} color={colors.accent} />
          <Text
            style={{
              fontFamily: "Montserrat_600SemiBold",
              fontSize: 16,
              color: colors.primaryText,
              marginLeft: 16,
            }}
          >
            Settings
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
