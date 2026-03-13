import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

const Menu = () => {
  const menus = useQuery(api.menus.getMenus);

  // get hari dari device
  const todayIndex = new Date().getDay(); // return dengan 0 = Sunday, 1 = Monday, ..., 6 = Saturday

  if (!menus) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weekly Menu</Text>
      <ScrollView>
      {menus.map((menu, index) => {
        return (
          <View
            key={menu._id}
            style={[
              styles.menuBox,
              index === todayIndex && styles.highlightBox
            ]}
          >
            <Text style={styles.dayTitle}>{menu.day} MENU</Text>
            <Text>Morning: {menu.morning}</Text>
            <Text>Afternoon: {menu.afternoon}</Text>
            <Text>Evening: {menu.evening}</Text>
          </View>
        );
      })}
      </ScrollView>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 10,
  },

  title: {
    alignSelf: "center",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 10,
  },

  menuBox: {
    borderWidth: 2,
    borderColor: "#333",
    borderRadius: 10,
    padding: 16,
    backgroundColor: "#f5f5f5",
  },

  highlightBox: {
    borderColor: "#007AFF",
    backgroundColor: "#dfefff",
  },

  dayTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
});

export default Menu;