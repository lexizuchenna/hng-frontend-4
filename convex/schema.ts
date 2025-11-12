import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    password: v.string(),
    created_at: v.string(),
  }).index("by_email", ["email"]),

  posts: defineTable({
    user: v.object({
      id: v.string(),
      name: v.string(),
    }),
    image_url: v.string(),
    caption: v.string(),
    description: v.string(),
    created_at: v.string(),
  }),
});
