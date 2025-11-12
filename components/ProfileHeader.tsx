import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { COLORS } from "@/constants";
import { Feather } from "@expo/vector-icons";
import { useMainContext } from "@/providers/MainProvider";

export default function ProfileHeader() {
  const { handleLogout } = useMainContext();
  return (
    <View
      style={{
        justifyContent: "space-between",
        flexDirection: "row",
        borderBottomWidth: 1,
        borderColor: COLORS.primaryText,
        marginBottom: 10,
      }}
    >
      <Text
        style={{
          color: COLORS.primaryText,
          fontSize: 20,
          fontFamily: "medium",
          marginBottom: 15,
        }}
      >
        User profile
      </Text>
      <TouchableOpacity onPress={handleLogout}>
        <Feather name="log-out" size={25} color={COLORS.primaryText} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({});
