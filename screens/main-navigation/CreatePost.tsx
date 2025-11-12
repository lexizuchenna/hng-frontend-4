import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { useMutation } from "convex/react";

import { COLORS, SIZES } from "@/constants";
import { api } from "@/convex/_generated/api";
import { useMainContext } from "@/providers/MainProvider";
import { useToast } from "@/providers/ToastProvider";
import { extractConvexError } from "@/utils";

export default function Login() {
  const navigation = useNavigation<NavigationProp>();
  const [imageLoading, setImageLoading] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const { user } = useMainContext();

  const { showToast } = useToast();

  const generateUploadUrl = useMutation(api.storage.generateUploadUrl);
  const createPost = useMutation(api.posts.createPost);
  const getUrl = useMutation(api.storage.getImageUrlFromId);
  const [formData, setFormData] = useState<Post>({
    caption: "",
    description: "",
    user: { id: user?.id!, name: user?.name! },
    image_url: "",
    created_at: new Date().toISOString(),
  });

  const pickAndUploadImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      showToast("Allow access to library to upload photos", "error");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.8,
      allowsEditing: true,
    });

    if (result.canceled) return;

    const image = result.assets[0];

    setImageLoading(true);

    try {
      const uploadUrl = await generateUploadUrl();

      const response = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": image.mimeType || "image/jpeg" },
        body: await (await fetch(image.uri)).blob(),
      });

      const { storageId } = await response.json();

      const image_url = await getUrl({ storageId });

      if (!image_url) {
        showToast("Image upload unsuccessful, try again", "error");
        return;
      }

      setFormData((prev) => ({ ...prev, image_url }));
    } catch (err: any) {
      console.error("Upload failed", err);
      showToast("Upload failed: " + err.message, "error");
    } finally {
      setImageLoading(false);
    }
  };

  const handleCreatePost = async () => {
    const { caption, image_url } = formData;

    try {
      if (!caption || !image_url) {
        showToast("Image and caption are required", "error");
        return;
      }

      setLoading(true);

      const { created_at, ...rest } = formData;

      const post = await createPost(rest);
      if (!post) {
        showToast("Error creating post", "error");
        return;
      }

      showToast("Post successfully created!!!", "success");
      navigation.navigate("feed");
    } catch (error) {
      console.log("error: ", error);
      showToast(extractConvexError(error), "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.secondaryBg }}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, marginHorizontal: 20, paddingTop: 30 }}>
          <Text
            style={{
              color: COLORS.primaryText,
              fontSize: 30,
              fontFamily: "medium",
              marginBottom: 15,
            }}
          >
            Create a post
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            style={{ height: 300, width: "100%" }}
            onPress={pickAndUploadImage}
          >
            <Image
              source={
                !formData.image_url
                  ? require("../../assets/images/upload.png")
                  : { uri: formData.image_url }
              }
              style={{ width: "100%" }}
              height={300}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <View>
            <TextInput
              placeholder="Add a caption"
              placeholderTextColor="rgba(255, 255, 255, .5)"
              style={[styles.input, { borderBottomWidth: 1 }]}
              keyboardType="default"
              value={formData.caption}
              onChangeText={(t) =>
                setFormData((prev) => ({ ...prev, caption: t }))
              }
            />
            <TextInput
              placeholder="Enter your message..."
              placeholderTextColor="rgba(255, 255, 255, .3)"
              style={[
                styles.input,
                { height: 120, textAlignVertical: "top", borderWidth: 1 },
              ]}
              multiline
              numberOfLines={5}
              value={formData.description}
              onChangeText={(t) =>
                setFormData((prev) => ({ ...prev, description: t }))
              }
            />
          </View>

          <View style={{ marginTop: 10 }}>
            <TouchableOpacity
              style={{
                backgroundColor: COLORS.primaryBg,
                paddingVertical: 13,
                borderRadius: 8,
                alignItems: "center",
                justifyContent: "center",
                width: SIZES.width - 40,
              }}
              onPress={handleCreatePost}
            >
              <Text
                style={{
                  color: COLORS.primaryText,
                  fontSize: 18,
                  fontFamily: "medium",
                }}
              >
                Post
              </Text>
            </TouchableOpacity>
          </View>

          <View style={{ position: "absolute", bottom: 40 }}>
            <TouchableOpacity
              style={{
                alignItems: "center",
                justifyContent: "center",
                width: SIZES.width - 40,
              }}
              onPress={() => navigation.navigate("register")}
            >
              <Text
                style={{
                  color: COLORS.primaryText,
                  fontSize: 18,
                  fontFamily: "medium",
                }}
              >
                Dont have an account yet?{" "}
                <Text style={{ color: COLORS.secondaryText }}>Signup</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
      {(imageLoading || loading) && (
        <View style={styles.loadingImage}>
          <ActivityIndicator size="large" color={COLORS.primaryBg} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    fontSize: 16,
    color: "#ffffff",
    fontFamily: "regular",
    width: "100%",

    borderColor: COLORS.secondaryText,
    paddingVertical: 15,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 17,
  },
  loadingImage: {
    height: SIZES.height,
    width: SIZES.width,
    backgroundColor: "rgba(0, 0, 0, .3)",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    inset: 0,
  },
});
