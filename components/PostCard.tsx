import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { formatDistanceToNow } from "date-fns";

type Post = {
  user: {
    name: string;
    id: string;
  };
  image_url: string;
  caption: string;
  description?: string;
  created_at: number | string;
};

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <View>
      <View
        style={{
          backgroundColor: "#fff",
          marginVertical: 10,
          elevation: 4,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 14,
            paddingVertical: 10,
          }}
        >
          <View
            style={{
              width: 42,
              height: 42,
              borderRadius: 21,
              backgroundColor: "#eee",
              justifyContent: "center",
              alignItems: "center",
              marginRight: 10,
            }}
          >
            <Text
              style={{
                fontWeight: "600",
                color: "#555",
                fontFamily: "bold",
                fontSize: 20,
              }}
            >
              {post.user.name.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontWeight: "700",
                fontSize: 15,
                color: "#111",
                fontFamily: "semi-bold",
              }}
            >
              {post.user.name}
            </Text>
            <Text
              style={{
                color: "#999",
                fontSize: 12,
              }}
            >
              {formatDistanceToNow(new Date(post.created_at), {
                addSuffix: true,
              })}
            </Text>
          </View>
        </View>

        <Image
          source={{ uri: post.image_url }}
          style={{
            width: "100%",
            height: 320,
            backgroundColor: "#ddd",
          }}
          resizeMode="cover"
        />

        <View
          style={{
            paddingHorizontal: 14,
            paddingVertical: 10,
          }}
        >
          <Text
            style={{
              fontWeight: "600",
              fontSize: 20,
              marginBottom: 4,
              color: "#111",
            }}
          >
            {post.caption}
          </Text>
          {post.description && (
            <Text
              style={{
                color: "#555",
                fontSize: 14,
                lineHeight: 20,
              }}
            >
              {post.description}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
};

export default PostCard;

const styles = StyleSheet.create({});
