import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft } from "lucide-react-native";
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
} from "@expo-google-fonts/montserrat";
import { useRouter } from "expo-router";
import { useTheme } from "../../components/theme/useTheme";
import { useUserStore } from "../../store/userStore";

export default function Register() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const login = useUserStore((state) => state.login);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handleRegister = async () => {
    if (!email || !username || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }

      await login(data.user);
      router.replace("/(tabs)/feed");
    } catch (error) {
      console.error("Registration error:", error);
      Alert.alert("Error", error.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar style={isDark ? "light" : "dark"} />

      <View
        style={{
          paddingTop: insets.top + 16,
          paddingHorizontal: 20,
          paddingBottom: 20,
        }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={28} color={colors.primaryText} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={{
            fontFamily: "Montserrat_700Bold",
            fontSize: 36,
            color: colors.primaryText,
            marginBottom: 12,
          }}
        >
          Create Account
        </Text>
        <Text
          style={{
            fontFamily: "Montserrat_400Regular",
            fontSize: 16,
            color: colors.secondaryText,
            marginBottom: 40,
          }}
        >
          Join ConnectSimple today
        </Text>

        <View style={{ marginBottom: 20 }}>
          <Text
            style={{
              fontFamily: "Montserrat_600SemiBold",
              fontSize: 14,
              color: colors.primaryText,
              marginBottom: 8,
            }}
          >
            Email
          </Text>
          <TextInput
            placeholder="your@email.com"
            placeholderTextColor={colors.tertiaryText}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            style={{
              backgroundColor: colors.cardBackground,
              borderRadius: 16,
              padding: 16,
              fontFamily: "Montserrat_400Regular",
              fontSize: 16,
              color: colors.primaryText,
              borderWidth: 1,
              borderColor: colors.border,
            }}
          />
        </View>

        <View style={{ marginBottom: 20 }}>
          <Text
            style={{
              fontFamily: "Montserrat_600SemiBold",
              fontSize: 14,
              color: colors.primaryText,
              marginBottom: 8,
            }}
          >
            Username
          </Text>
          <TextInput
            placeholder="username"
            placeholderTextColor={colors.tertiaryText}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            style={{
              backgroundColor: colors.cardBackground,
              borderRadius: 16,
              padding: 16,
              fontFamily: "Montserrat_400Regular",
              fontSize: 16,
              color: colors.primaryText,
              borderWidth: 1,
              borderColor: colors.border,
            }}
          />
        </View>

        <View style={{ marginBottom: 32 }}>
          <Text
            style={{
              fontFamily: "Montserrat_600SemiBold",
              fontSize: 14,
              color: colors.primaryText,
              marginBottom: 8,
            }}
          >
            Password
          </Text>
          <TextInput
            placeholder="••••••••"
            placeholderTextColor={colors.tertiaryText}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={{
              backgroundColor: colors.cardBackground,
              borderRadius: 16,
              padding: 16,
              fontFamily: "Montserrat_400Regular",
              fontSize: 16,
              color: colors.primaryText,
              borderWidth: 1,
              borderColor: colors.border,
            }}
          />
        </View>

        <TouchableOpacity
          onPress={handleRegister}
          disabled={loading}
          style={{
            backgroundColor: loading ? colors.searchBackground : colors.accent,
            borderRadius: 24,
            padding: 18,
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text
              style={{
                fontFamily: "Montserrat_600SemiBold",
                fontSize: 18,
                color: "white",
              }}
            >
              Create Account
            </Text>
          )}
        </TouchableOpacity>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text
            style={{
              fontFamily: "Montserrat_400Regular",
              fontSize: 14,
              color: colors.secondaryText,
            }}
          >
            Already have an account?{" "}
          </Text>
          <TouchableOpacity onPress={() => router.push("/auth/login")}>
            <Text
              style={{
                fontFamily: "Montserrat_600SemiBold",
                fontSize: 14,
                color: colors.accent,
              }}
            >
              Sign In
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
