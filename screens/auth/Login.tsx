import {
  ActivityIndicator,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { COLORS, SIZES } from "@/constants";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { useMainContext } from "@/providers/MainProvider";

export default function Login() {
  const navigation = useNavigation<NavigationProp>();
  const [loading, setLoading] = useState<boolean>(false);

  const { handleLogin } = useMainContext();

  const [formData, setFormData] = useState<LoginUserForm>({
    email: "",
    password: "",
  });

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.secondaryBg }}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaProvider>
          <SafeAreaView
            style={{ flex: 1, marginHorizontal: 20, paddingTop: 30 }}
          >
            <Text
              style={{
                color: COLORS.primaryText,
                fontSize: 40,
                fontFamily: "medium",
                marginBottom: 15,
              }}
            >
              Welcome back!
            </Text>
            <View>
              <TextInput
                placeholder="Email address"
                placeholderTextColor="rgba(255, 255, 255, .3)"
                style={styles.input}
                textContentType="emailAddress"
                keyboardType="email-address"
                value={formData.email}
                onChangeText={(t) =>
                  setFormData((prev) => ({ ...prev, email: t }))
                }
              />
              <TextInput
                placeholder="Password"
                placeholderTextColor="rgba(255, 255, 255, .3)"
                style={styles.input}
                textContentType="password"
                value={formData.password}
                secureTextEntry
                onChangeText={(t) =>
                  setFormData((prev) => ({ ...prev, password: t }))
                }
              />
            </View>

            <View style={{ marginTop: 40 }}>
              <TouchableOpacity
                style={{
                  backgroundColor: COLORS.primaryBg,
                  paddingVertical: 13,
                  borderRadius: 8,
                  alignItems: "center",
                  justifyContent: "center",
                  width: SIZES.width - 40,
                }}
                onPress={() => {
                  Keyboard.dismiss();
                  handleLogin(formData, setLoading);
                }}
                disabled={loading}
              >
                <Text
                  style={{
                    color: COLORS.primaryText,
                    fontSize: 18,
                    fontFamily: "medium",
                  }}
                >
                  {loading ? (
                    <ActivityIndicator size="small" color={"#fff"} />
                  ) : (
                    "Login"
                  )}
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
      </TouchableWithoutFeedback>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    fontSize: 16,
    color: "#ffffff",
    fontFamily: "regular",
    width: "100%",
    borderWidth: 1,
    borderColor: COLORS.secondaryText,
    paddingVertical: 15,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 17,
  },
});
