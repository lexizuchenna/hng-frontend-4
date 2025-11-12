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
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";

import { COLORS, SIZES } from "@/constants";
import { useMainContext } from "@/providers/MainProvider";

export default function Register() {
  const navigation = useNavigation<NavigationProp>();
  const [loading, setLoading] = useState<boolean>(false);
  const { handleSignup } = useMainContext();

  const [formData, setFormData] = useState<CreateUserForm>({
    email: "",
    password: "",
    name: "",
    confirm_password: "",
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
              Hello!
            </Text>
            <View>
              <TextInput
                placeholder="Full name"
                placeholderTextColor="rgba(255, 255, 255, .3)"
                style={styles.input}
                value={formData.name}
                onChangeText={(t) =>
                  setFormData((prev) => ({ ...prev, name: t }))
                }
              />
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
              <TextInput
                placeholder="Confirm Password"
                placeholderTextColor="rgba(255, 255, 255, .3)"
                style={styles.input}
                textContentType="password"
                value={formData.confirm_password}
                secureTextEntry
                onChangeText={(t) =>
                  setFormData((prev) => ({ ...prev, confirm_password: t }))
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
                disabled={loading}
                onPress={() => {
                  Keyboard.dismiss();
                  handleSignup(formData, setLoading);
                }}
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
                    "Sign up"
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
                onPress={() => navigation.navigate("login")}
              >
                <Text
                  style={{
                    color: COLORS.primaryText,
                    fontSize: 18,
                    fontFamily: "medium",
                  }}
                >
                  Already have an account?{" "}
                  <Text style={{ color: COLORS.secondaryText }}>Login</Text>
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
