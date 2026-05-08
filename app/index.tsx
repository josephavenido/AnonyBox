import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();
  const [link, setLink] = useState("");

  const handleSend = () => {
    if (!link) return alert("Paste a link first");

    const parts = link.split("username=");
    if (parts.length < 2) {
      alert("Invalid link");
      return;
    }

    const username = parts[1];

    router.push(`/send?username=${username}`);
  };

  return (
    <View style={styles.container}>
      {/* 🔥 APP TITLE */}
      <Text style={styles.title}>AnonyBox 💬</Text>
      <Text style={styles.subtitle}>
        Send and receive anonymous messages
      </Text>

      {/* 🔥 BUTTONS */}
      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => router.push("/login")}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => router.push("/register")}
      >
        <Text style={styles.secondaryText}>Create Account</Text>
      </TouchableOpacity>

      {/* 🔥 SEND MESSAGE SECTION */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Send Anonymous Message</Text>

        <TextInput
          placeholder="Paste link here..."
          value={link}
          onChangeText={setLink}
          style={styles.input}
          placeholderTextColor="#aaa"
        />

        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.buttonText}>Send 🚀</Text>
        </TouchableOpacity>
      </View>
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
    fontSize: 34,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
  },
  subtitle: {
    color: "white",
    textAlign: "center",
    marginBottom: 30,
  },
  primaryButton: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 10,
  },
  secondaryButton: {
    borderColor: "white",
    borderWidth: 1,
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    fontWeight: "bold",
  },
  secondaryText: {
    color: "white",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 25,
    padding: 20,
  },
  sectionTitle: {
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 15,
    padding: 12,
    marginBottom: 10,
  },
  sendButton: {
    backgroundColor: "#6C63FF",
    padding: 15,
    borderRadius: 20,
    alignItems: "center",
  },
});