import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { COLORS, samplePosts } from "@/constants";
import ProfileHeader from "@/components/ProfileHeader";
import PostCard from "@/components/PostCard";

export default function Login() {
  const handleLogout = async () => {};

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.secondaryBg }}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, marginHorizontal: 20, paddingTop: 30 }}>
          <ProfileHeader onLogout={handleLogout} />

          <View
            style={{
              width: "100%",
              flexDirection: "row",
              columnGap: 15,
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <View
              style={{
                width: 65,
                height: 65,
                borderRadius: 100,
                backgroundColor: COLORS.primaryBg,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  textTransform: "uppercase",
                  color: COLORS.primaryText,
                  fontFamily: "extra-bold",
                  fontSize: 50,
                }}
              >
                a
              </Text>
            </View>
            <View>
              <Text
                style={{
                  color: COLORS.primaryText,
                  fontSize: 25,
                  fontFamily: "bold",
                }}
              >
                Alexander Uchenna
              </Text>
              <Text
                style={{
                  color: "rgba(255, 255, 255, .8)",
                  fontSize: 18,
                  fontFamily: "regular",
                }}
              >
                lexizuchenna@gmail.com
              </Text>
            </View>
          </View>
          <View>
            <Text
              style={{
                color: COLORS.primaryText,
                fontSize: 18,
                fontFamily: "medium",
                marginBottom: 15,
              }}
            >
              Recent posts
            </Text>

            <FlatList
              data={samplePosts}
              keyExtractor={({ id }) => id}
              renderItem={({ item }) => <PostCard post={item} />}
              ListFooterComponent={<View style={{ height: 250 }} />}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </View>
  );
}

const styles = StyleSheet.create({});
