import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const addMenu = mutation({
  args: {
    day: v.string(),
    morning: v.string(),
    afternoon: v.string(),
    evening: v.string(),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("menus", args);
    return id;
  },
});

export const getMenus = query({
  handler: async (ctx) => {
    return await ctx.db.query("menus").collect();
  },
});

export const seedMenus = mutation({
  handler: async (ctx) => {
    const menus = [
      {
        day: "SUNDAY",
        morning: "Template",
        afternoon: "Template",
        evening: "Template"
      },
      {
        day: "MONDAY",
        morning: "Template",
        afternoon: "Template",
        evening: "Template"
      },
      {
        day: "TUESDAY",
        morning: "Template",
        afternoon: "Template",
        evening: "Template"
      },
      {
        day: "WEDNESDAY",
        morning: "Template",
        afternoon: "Template",
        evening: "Template"
      },
      {
        day: "THURSDAY",
        morning: "Template",
        afternoon: "Template",
        evening: "Template"
      },
      {
        day: "FRIDAY",
        morning: "Template",
        afternoon: "Template",
        evening: "Template"
      },
      {
        day: "SATURDAY",
        morning: "Template",
        afternoon: "Template",
        evening: "Template"
      }
    ];

    for (const menu of menus) {
      await ctx.db.insert("menus", menu);
    }

    return "Seeded menus";
  },
});