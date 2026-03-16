import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { api } from "../convex/_generated/api";
import { UserContext } from "./_layout";
import convex from "../constants/convex";

export default function Login() {
  const userContext = useContext(UserContext);
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  if (!userContext) return null;

  const handleLogin = async () => {
    try {
      const result = await convex.query(api.auth.login, { username, password });

      if (result === "invalid_credentials") {
        alert("Username or password is incorrect.");
        return;
      }

      if (result === "blocked_status") {
        alert("Your account is not allowed to login.");
        return;
      }

      if (result) {
        userContext.setUser(result);
        router.replace("/UNKLAB_CAFETERIA_SYSTEM/home");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Please try again.");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>UNKLAB CAFETERIA SYSTEM</Text>

        <TextInput
          placeholder="Unklab Email"
          style={styles.input}
          onChangeText={setUsername}
          value={username}
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          onChangeText={setPassword}
          value={password}
        />

        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#f2f2f2"
  },

  card:{
    width:"85%",
    backgroundColor:"white",
    padding:25,
    borderRadius:12,
    shadowColor:"#000",
    elevation:10
  },

  title:{
    fontSize:28,
    fontWeight:"bold",
    marginBottom:20,
    textAlign:"center"
  },

  input:{
    borderWidth:1,
    borderColor:"#ddd",
    borderRadius:8,
    padding:12,
    marginBottom:15,
    fontSize:16
  },

  button:{
    backgroundColor:"#007AFF",
    padding:14,
    borderRadius:8,
    alignItems:"center",
    marginTop:5
  },

  buttonText:{
    color:"white",
    fontSize:16,
    fontWeight:"600"
  },

  link:{
    marginTop:15,
    color:"#007AFF",
    textAlign:"center"
  }

});