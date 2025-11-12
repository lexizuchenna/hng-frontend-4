import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useQuery } from "convex/react";

import { COLORS } from "@/constants";
import ProfileHeader from "@/components/ProfileHeader";
import PostCard from "@/components/PostCard";
import { useMainContext } from "@/providers/MainProvider";
import EmptyPost from "@/components/EmptyPost";
import { api } from "@/convex/_generated/api";

export default function Profile() {
  const { user } = useMainContext();
  const userPosts = useQuery(api.posts.fetchPostsByUser, { userId: user?.id! });
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.secondaryBg }}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, marginHorizontal: 20, paddingTop: 30 }}>
          <ProfileHeader />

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
                {user?.name.split("")[0]}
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
                {user?.name}
              </Text>
              <Text
                style={{
                  color: "rgba(255, 255, 255, .8)",
                  fontSize: 18,
                  fontFamily: "regular",
                }}
              >
                {user?.email}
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
              Your recent posts
            </Text>

            <FlatList
              data={userPosts}
              keyExtractor={({ _id }) => _id}
              renderItem={({ item }) => <PostCard post={item} />}
              ListFooterComponent={<View style={{ height: 250 }} />}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={EmptyPost}
            />
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </View>
  );
}

const styles = StyleSheet.create({});
