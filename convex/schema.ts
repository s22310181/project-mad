import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  menus: defineTable({
    day: v.string(),
    morning: v.string(),
    afternoon: v.string(),
    evening: v.string(),
  }),
  users: defineTable({
    username: v.string(),
    email: v.string(),
    password: v.string(),
    status: v.number(), // 0 for outsider, 1 for asrama
    name: v.string(),
    weeklyMenu: v.string(),
    feedback: v.string(),
  }).index("by_username", ["username"]),
  scans: defineTable({
    userId: v.id("users"),
    timestamp: v.number(),
  }).index("by_userId", ["userId"]),
});