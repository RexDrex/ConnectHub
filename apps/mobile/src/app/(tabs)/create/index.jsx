import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Image as ImageIcon, X } from "lucide-react-native";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
} from "@expo-google-fonts/montserrat";
import { useRouter } from "expo-router";
import { useTheme } from "../../../components/theme/useTheme";
import { useUserStore } from "../../../store/userStore";
import { useUpload } from "../../../utils/useUpload";

export default function Create() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const user = useUserStore((state) => state.user);
  const [content, setContent] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [upload] = useUpload();

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0]);
    }
  };

  const handlePost = async () => {
    if (!content && !selectedImage) {
      Alert.alert("Error", "Please add some content or an image");
      return;
    }

    setUploading(true);

    try {
      let imageUrl = null;

      if (selectedImage) {
        const uploadResult = await upload({
          reactNativeAsset: {
            uri: selectedImage.uri,
            name: selectedImage.fileName || "image.jpg",
            mimeType: selectedImage.mimeType || "image/jpeg",
          },
        });

        if (uploadResult.error) {
          throw new Error(uploadResult.error);
        }

        imageUrl = uploadResult.url;
      }

      const response = await fetch("/api/posts/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id,
          content,
          imageUrl,
        }),
      });

      if (!response.ok) throw new Error("Failed to create post");

      setContent("");
      setSelectedImage(null);
      Alert.alert("Success", "Post created successfully!");
      router.push("/(tabs)/feed");
    } catch (error) {
      console.error("Post creation error:", error);
      Alert.alert("Error", "Failed to create post");
    } finally {
      setUploading(false);
    }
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
          Sign in to create posts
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
        <Text
          style={{
            fontFamily: "Montserrat_700Bold",
            fontSize: 32,
            color: colors.primaryText,
          }}
        >
          Create Post
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        <TextInput
          placeholder="What's on your mind?"
          placeholderTextColor={colors.tertiaryText}
          value={content}
          onChangeText={setContent}
          multiline
          style={{
            backgroundColor: colors.cardBackground,
            borderRadius: 20,
            padding: 20,
            fontFamily: "Montserrat_400Regular",
            fontSize: 16,
            color: colors.primaryText,
            minHeight: 150,
            textAlignVertical: "top",
            borderWidth: 1,
            borderColor: colors.border,
          }}
        />

        {selectedImage && (
          <View style={{ marginTop: 20, position: "relative" }}>
            <Image
              source={selectedImage.uri}
              style={{
                width: "100%",
                height: 300,
                borderRadius: 20,
              }}
              contentFit="cover"
            />
            <TouchableOpacity
              onPress={() => setSelectedImage(null)}
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: "rgba(0, 0, 0, 0.6)",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <X size={20} color="white" />
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity
          onPress={pickImage}
          style={{
            marginTop: 20,
            backgroundColor: colors.searchBackground,
            borderRadius: 20,
            padding: 20,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 1,
            borderColor: colors.border,
            borderStyle: "dashed",
          }}
        >
          <ImageIcon size={24} color={colors.accent} />
          <Text
            style={{
              fontFamily: "Montserrat_600SemiBold",
              fontSize: 16,
              color: colors.accent,
              marginLeft: 12,
            }}
          >
            {selectedImage ? "Change Image" : "Add Image"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handlePost}
          disabled={uploading || (!content && !selectedImage)}
          style={{
            marginTop: 20,
            backgroundColor:
              uploading || (!content && !selectedImage)
                ? colors.searchBackground
                : colors.accent,
            borderRadius: 24,
            padding: 18,
            alignItems: "center",
          }}
        >
          {uploading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text
              style={{
                fontFamily: "Montserrat_600SemiBold",
                fontSize: 18,
                color: "white",
              }}
            >
              Post
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
