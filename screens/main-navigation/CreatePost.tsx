import {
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

import { COLORS, SIZES } from "@/constants";

export default function Login() {
  const navigation = useNavigation<NavigationProp>();

  const [formData, setFormData] = useState<{
    media: {
      photo?: string;
    };
    caption: string;
    description?: string;
  }>({ caption: "", description: "", media: { photo: "" } });

  const handleCreatePost = async () => {};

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
          <View style={{ height: 300, width: "100%" }}>
            <Image
              source={{
                uri: "https://market-resized.envatousercontent.com/previews/files/467057981/Image-Preview.jpg?w=590&h=590&cf_fit=crop&crop=top&format=auto&q=85&s=de5d95e9ab62b8a301cae06ec1858f8f6a0239e517cbe45abd4add13a4458b9a",
              }}
              style={{ width: "100%" }}
              height={300}
            />
          </View>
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
});
