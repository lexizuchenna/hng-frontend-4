import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { COLORS, samplePosts } from "@/constants";
import PostCard from "@/components/PostCard";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import EmptyPost from "@/components/EmptyPost";

interface FeedPost extends Post {
  id: string;
}

export default function Feed() {
  const posts = useQuery(api.posts.fetchPosts);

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
              <FlatList
                data={posts}
                keyExtractor={({ _id }) => _id}
                renderItem={({ item }) => <PostCard post={item} />}
                ListFooterComponent={<View style={{ height: 70 }} />}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={EmptyPost}
              />
            </View>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </View>
  );
}

const styles = StyleSheet.create({});
