import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useState } from "react";

import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";

import { useRouter } from "expo-router";

import { addDoc, collection, getFirestore } from "firebase/firestore";

import app from "../firebase.js";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const auth = getAuth(app);
  const db = getFirestore(app);
  const router = useRouter();

  const handleRegister = () => {
    if (!email || !password || !username) {
      alert("Fill all fields");
      return;
    }

    createUserWithEmailAndPassword(auth, email.trim(), password)
      .then(async (userCredential) => {
        const user = userCredential.user;

        await addDoc(collection(db, "users"), {
          uid: user.uid,
          username: username,
        });

        alert("Account created!");

        router.replace("/login");
      })
      .catch((error) => {
        alert(error.message);
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account ✨</Text>

      <TextInput
        placeholder="Username"
        placeholderTextColor="#aaa"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        placeholderTextColor="#aaa"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#aaa"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/login")}>
        <Text style={styles.link}>Already have an account?</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6C63FF",
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 28,
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  input: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 20,
    alignItems: "center",
  },

  buttonText: {
    fontWeight: "bold",
  },

  link: {
    color: "white",
    textAlign: "center",
    marginTop: 15,
  },
});
