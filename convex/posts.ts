import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createPost = mutation({
  args: {
    user: v.object({
      id: v.string(),
      name: v.string(),
    }),
    image_url: v.string(),
    caption: v.string(),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.user.id as any);
    console.log("user: ", user);
    if (!user) {
      throw new Error("User not found");
    }

    const postId = await ctx.db.insert("posts", {
      user: {
        id: args.user.id,
        name: args.user.name,
      },
      image_url: args.image_url,
      caption: args.caption,
      description: args.description ?? "",
      created_at: new Date().toISOString(),
    });

    return postId;
  },
});

export const fetchPosts = query({
  args: {},
  handler: async (ctx) => {
    const posts = await ctx.db.query("posts").order("desc").collect();
    return posts;
  },
});

export const fetchPostsByUser = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const posts = await ctx.db
      .query("posts")
      .filter((q) => q.eq(q.field("user.id"), args.userId))
      .order("desc")
      .collect();

    return posts;
  },
});
