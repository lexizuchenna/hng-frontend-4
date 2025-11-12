import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { COLORS, SIZES } from "@/constants";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

export default function Onboarding() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.secondaryBg }}>
      <SafeAreaProvider>
        <SafeAreaView
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            marginHorizontal: 20,
          }}
        >
          <Image
            source={require("../assets/images/icon.png")}
            style={{
              width: 100,
              height: 100,
            }}
          />
          <Text
            style={{
              color: COLORS.primaryText,
              fontSize: 40,
              fontFamily: "bold",
              textAlign: "center",
              marginBottom: 15,
            }}
          >
            Stay Close to What Matters
          </Text>
          <Text
            style={{
              color: COLORS.primaryText,
              fontSize: 20,
              fontFamily: "medium",
              textAlign: "center",
            }}
          >
            Join a community where your voice matters and your moments spark
            conversations
          </Text>

          <View style={{ position: "absolute", bottom: 40 }}>
            <TouchableOpacity
              style={{
                backgroundColor: COLORS.primaryBg,
                paddingVertical: 13,
                borderRadius: 8,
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
                  fontFamily: "bold",
                }}
              >
                Sign up
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                backgroundColor: COLORS.primaryText,
                paddingVertical: 13,
                borderRadius: 8,
                alignItems: "center",
                justifyContent: "center",
                width: SIZES.width - 40,
                marginTop: 10,
              }}
              onPress={() => navigation.navigate("login")}
            >
              <Text
                style={{
                  color: COLORS.primaryBg,
                  fontSize: 18,
                  fontFamily: "bold",
                }}
              >
                Login
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </View>
  );
}

const styles = StyleSheet.create({});
