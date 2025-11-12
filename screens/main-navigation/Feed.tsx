import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { COLORS, samplePosts } from "@/constants";
import PostCard from "@/components/PostCard";

export default function Feed() {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.secondaryBg }}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, paddingTop: 20 }}>
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              borderBottomWidth: 1,
              borderColor: COLORS.primaryText,
              marginBottom: 10,
              paddingBottom: 10,
            }}
          >
            <Text
              style={{
                color: COLORS.primaryText,
                fontSize: 25,
                fontFamily: "extra-bold",
              }}
            >
              Framez
            </Text>
          </View>

          <View
            style={{
              flex: 1,
              marginHorizontal: 20,
            }}
          >
            <View>
              {/* <Text
                style={{
                  color: COLORS.primaryText,
                  fontSize: 18,
                  fontFamily: "medium",
                  marginBottom: 10,
                }}
              >
                The world’s talking, jump in!
              </Text> */}

              <FlatList
                data={samplePosts}
                keyExtractor={({ id }) => id}
                renderItem={({ item }) => <PostCard post={item} />}
                ListFooterComponent={<View style={{ height: 70 }} />}
                showsVerticalScrollIndicator={false}
              />
            </View>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </View>
  );
}

const styles = StyleSheet.create({});
