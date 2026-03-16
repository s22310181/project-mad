import { useRouter } from "expo-router";
import { useContext } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { UserContext } from "../_layout";

export default function Home() {
  const userContext = useContext(UserContext);
  const router = useRouter();

  if (!userContext) return null;

  const name = userContext.user?.name ?? "Guest";

  const userScans = useQuery(
    api.scans.getScansByUser,
    userContext.user ? { userId: userContext.user._id as Id<"users"> } : "skip"
  );

  const scanCount = userScans?.length ?? 0;

  const handleLogout = () => {
    userContext.setUser(null);
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>

      <Text style={styles.welcome}>Welcome, {name}</Text>

      <Text style={styles.subTitle}>Scan history</Text>
      <Text style={styles.scanInfo}>Total scans: {scanCount}</Text>

      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center"
  },

  title:{
    fontSize:22,
    marginBottom:10
  },

  welcome:{
    fontSize:18,
    marginBottom:20
  },

  subTitle:{
    fontSize:16,
    fontWeight:"bold",
    marginBottom:10
  },

  scanInfo:{
    fontSize:14,
    marginBottom:20
  },

  logoutButton:{
    position: "absolute",
    top: 20,
    right: 20,
    backgroundColor:"#ff3b30",
    padding:12,
    borderRadius:8
  },

  logoutText:{
    color:"white",
    fontWeight:"bold"
  }

});