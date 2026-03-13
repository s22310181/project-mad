import { useContext } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AuthContext } from "../src/context/AuthContext";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function Home() {
  const auth = useContext(AuthContext);

  if (!auth) return null;

  const name = auth.user?.name ?? "Guest";

  const userScans = useQuery(
    api.scans.getScansByUser,
    auth.user ? { userId: auth.user._id } : "skip"
  );

  const scanCount = userScans?.length ?? 0;

  const handleLogout = () => {
    auth.logout();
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