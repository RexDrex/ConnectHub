import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { MessageCircle } from "lucide-react-native";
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

export default function Messages() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const user = useUserStore((state) => state.user);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showBorder, setShowBorder] = useState(false);

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
    PlusJakartaSans_600SemiBold,
  });

  useEffect(() => {
    if (user) {
      loadConversations();
    }
  }, [user]);

  const loadConversations = async () => {
    try {
      const response = await fetch("/api/messages/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user?.id }),
      });

      if (!response.ok) throw new Error("Failed to load conversations");

      const data = await response.json();
      setConversations(data.conversations);
    } catch (error) {
      console.error("Conversations error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleScroll = (event) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    setShowBorder(scrollY > 10);
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadConversations();
  };

  if (!fontsLoaded || loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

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
          Sign in to view messages
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/auth/login")}
          style={{
            backgroundColor: colors.accent,
            paddingHorizontal: 32,
            paddingVertical: 16,
            borderRadius: 24,
            marginTop: 20,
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
      </View>
    );
  }

  const ConversationCard = ({ conversation }) => (
    <TouchableOpacity
      onPress={() =>
        router.push(`/(tabs)/messages/${conversation.other_user_id}`)
      }
      style={{
        backgroundColor: colors.cardBackground,
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        marginHorizontal: 20,
        borderWidth: 1,
        borderColor: colors.border,
        flexDirection: "row",
        alignItems: "center",
      }}
    >
      {conversation.other_profile_pic ? (
        <Image
          source={conversation.other_profile_pic}
          style={{ width: 56, height: 56, borderRadius: 28 }}
          contentFit="cover"
        />
      ) : (
        <View
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: colors.accent,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text
            style={{
              fontFamily: "Montserrat_700Bold",
              fontSize: 24,
              color: "white",
            }}
          >
            {conversation.other_username?.[0]?.toUpperCase()}
          </Text>
        </View>
      )}

      <View style={{ flex: 1, marginLeft: 16 }}>
        <Text
          style={{
            fontFamily: "PlusJakartaSans_600SemiBold",
            fontSize: 18,
            color: colors.primaryText,
            marginBottom: 4,
          }}
        >
          {conversation.other_username}
        </Text>
        <Text
          style={{
            fontFamily: "Montserrat_400Regular",
            fontSize: 14,
            color: colors.secondaryText,
          }}
          numberOfLines={1}
        >
          {conversation.content}
        </Text>
      </View>

      {!conversation.read && conversation.receiver_id === user.id && (
        <View
          style={{
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: colors.accent,
          }}
        />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style={isDark ? "light" : "dark"} />

      <View
        style={{
          paddingTop: insets.top + 20,
          paddingBottom: 20,
          paddingHorizontal: 20,
          backgroundColor: colors.background,
          borderBottomWidth: showBorder ? 1 : 0,
          borderBottomColor: colors.border,
        }}
      >
        <Text
          style={{
            fontFamily: "Montserrat_700Bold",
            fontSize: 32,
            color: colors.primaryText,
          }}
        >
          Messages
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: 20,
          paddingBottom: insets.bottom + 80,
        }}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.accent}
          />
        }
      >
        {conversations.length === 0 ? (
          <View style={{ paddingHorizontal: 20, paddingTop: 40 }}>
            <View
              style={{
                width: 120,
                height: 120,
                backgroundColor: colors.searchBackground,
                borderRadius: 60,
                alignItems: "center",
                justifyContent: "center",
                alignSelf: "center",
                marginBottom: 24,
              }}
            >
              <MessageCircle size={48} color={colors.secondaryText} />
            </View>
            <Text
              style={{
                fontFamily: "Montserrat_600SemiBold",
                fontSize: 18,
                color: colors.secondaryText,
                textAlign: "center",
              }}
            >
              No messages yet
            </Text>
            <Text
              style={{
                fontFamily: "Montserrat_400Regular",
                fontSize: 14,
                color: colors.tertiaryText,
                textAlign: "center",
                marginTop: 8,
              }}
            >
              Start a conversation with someone!
            </Text>
          </View>
        ) : (
          conversations.map((conversation) => (
            <ConversationCard
              key={conversation.id}
              conversation={conversation}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}
