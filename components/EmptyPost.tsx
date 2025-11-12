import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { SIZES } from "@/constants";

export default function EmptyPost() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        height: SIZES.height / 2,
      }}
    >
      <Text
        style={{
          fontFamily: "semi-bold",
          fontSize: 18,
          color: "#ffffff",
          textAlign: "center",
        }}
      >
        There are currently no posts available, new posts will arrive once they
        are made
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({});
