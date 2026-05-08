import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useState } from "react";

import {
  addDoc,
  collection,
  getDocs,
  getFirestore,
  query,
  where,
} from "firebase/firestore";

import app from "../firebase.js";

import { useLocalSearchParams } from "expo-router";

export default function Send() {
  const { username } = useLocalSearchParams();

  const [message, setMessage] = useState("");
  const [color, setColor] = useState("#ffffff");

  const db = getFirestore(app);

  const handleSend = async () => {
    try {
      if (!username) {
        alert("Invalid link");
        return;
      }

      if (!message) {
        alert("Enter message");
        return;
      }

      // 🔥 FIND USER
      const q = query(
        collection(db, "users"),
        where("username", "==", username),
      );

      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        alert("User not found");
        return;
      }

      const userData = snapshot.docs[0].data();

      // 🔥 SAVE MESSAGE
      await addDoc(collection(db, "messages"), {
        receiverId: userData.uid,
        text: message,
        color: color,
        createdAt: new Date(),
      });

      alert("Message sent!");

      setMessage("");
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Send Anonymous 💬</Text>

      <TextInput
        placeholder="Type your message..."
        value={message}
        onChangeText={setMessage}
        style={styles.input}
        placeholderTextColor="#aaa"
      />

      {/* 🎨 COLORS */}
      <Text style={styles.colorText}>Choose background:</Text>

      <View style={styles.colors}>
        {["#ffffff", "#ffcccc", "#ccffcc", "#ccccff", "#ffffcc"].map((c) => (
          <TouchableOpacity
            key={c}
            style={[
              styles.colorBox,
              { backgroundColor: c },
              color === c && styles.selected,
            ]}
            onPress={() => setColor(c)}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSend}>
        <Text style={styles.buttonText}>Send 🚀</Text>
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
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
  },

  colorText: {
    color: "white",
    marginBottom: 10,
  },

  colors: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  colorBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
  },

  selected: {
    borderWidth: 3,
    borderColor: "#000",
  },

  button: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 20,
    alignItems: "center",
  },

  buttonText: {
    fontWeight: "bold",
  },
});
