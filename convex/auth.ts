import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import bcrypt from "bcryptjs";

export const register = mutation({
  args: {
    username: v.string(),
    email: v.string(),
    password: v.string(),
    name: v.string(),
    status: v.number(),
    weeklyMenu: v.string(),
    feedback: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("users")
      .withIndex("by_username", (q) => q.eq("username", args.username))
      .first();

      if (existing) {
      return false;
    }

    const hashedPassword = await bcrypt.hash(args.password, 10);

    await ctx.db.insert("users", {
      username: args.username,
      email: args.email,
      password: hashedPassword,
      status: args.status,
      name: args.name,
      weeklyMenu: args.weeklyMenu,
      feedback: args.feedback,
    });

    return true;
  },
});

export const login = query({
  args: {
    username: v.string(),
    password: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_username", (q) => q.eq("username", args.username))
      .first();

    if (!user) {
      return "invalid_credentials";
    }

    const isPasswordValid = await bcrypt.compare(args.password, user.password);
    if (!isPasswordValid) {
      return "invalid_credentials";
    }

    if (user.status === 1) {
      return "blocked_status";
    }

    return { ...user, _id: user._id };
  },
});

export const getUser = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.userId);
  },
});

export const seedUsers = mutation({
  handler: async (ctx) => {
    const users = [
      {
        username: "exampleemail@student.school.com",
        email: "exampleemail@student.school.com",
        password: await bcrypt.hash("12345", 10),
        status: 0,
        name: "Placeholder1",
        weeklyMenu: "Nasi Goreng, Ayam Bakar",
        feedback: "Good food"
      },
      {
        username: "exampleemail2@student.school.com",
        email: "exampleemail2@student.school.com",
        password: await bcrypt.hash("12345", 10),
        status: 1,
        name: "Placeholder2",
        weeklyMenu: "Sate Ayam, Gado-gado",
        feedback: "Tasty"
      }
    ];

    for (const user of users) {
      await ctx.db.insert("users", user);
    }

    return "Seeded users";
  },
});