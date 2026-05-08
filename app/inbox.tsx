import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useEffect, useRef, useState } from "react";

import {
  collection,
  deleteDoc,
  doc,
  getFirestore,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";

import { getAuth } from "firebase/auth";

import app from "../firebase.js";

import * as Sharing from "expo-sharing";

import ViewShot from "react-native-view-shot";

export default function Inbox() {
  const [messages, setMessages] = useState<any[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);

  const db = getFirestore(app);
  const user = getAuth(app).currentUser;

  const viewShotRef = useRef<any>(null);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "messages"),
      where("receiverId", "==", user.uid),
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...docItem.data(),
      }));

      setMessages(data);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, "messages", id));
    setSelectedMessage(null);
  };

  const shareStory = async () => {
    try {
      if (!viewShotRef.current) return;

      const uri = await viewShotRef.current.capture();

      await Sharing.shareAsync(uri);
    } catch (error) {
      alert("Error sharing");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inbox 💌</Text>

      {messages.length === 0 ? (
        <Text style={styles.empty}>No messages yet 😢</Text>
      ) : (
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => setSelectedMessage(item)}>
              <View
                style={[
                  styles.card,
                  {
                    backgroundColor: item.color || "#ffffff",
                  },
                ]}
              >
                <Text style={styles.message}>{item.text}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      {/* 🔥 MODAL */}
      <Modal
        visible={selectedMessage !== null}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <ViewShot ref={viewShotRef} options={{ format: "png", quality: 1 }}>
            <View
              style={[
                styles.popupCard,
                {
                  backgroundColor: selectedMessage?.color || "#fff",
                },
              ]}
            >
              <Text style={styles.popupText}>{selectedMessage?.text}</Text>

              <Text style={styles.smallText}>
                Anonymous message from AnonyBox
              </Text>
            </View>
          </ViewShot>

          {/* SHARE */}
          <TouchableOpacity style={styles.shareButton} onPress={shareStory}>
            <Text style={styles.buttonText}>Share to Story 📲</Text>
          </TouchableOpacity>

          {/* DELETE */}
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => {
              if (selectedMessage) {
                handleDelete(selectedMessage.id);
              }
            }}
          >
            <Text style={styles.buttonText}>Delete 🗑️</Text>
          </TouchableOpacity>

          {/* CLOSE */}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSelectedMessage(null)}
          >
            <Text style={styles.buttonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6C63FF",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 20,
  },

  empty: {
    color: "white",
    textAlign: "center",
    marginTop: 50,
  },

  card: {
    padding: 15,
    borderRadius: 20,
    marginBottom: 12,
  },

  message: {
    fontSize: 16,
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

 popupCard: {
  width: 300,
  height: 300,
  borderRadius: 30,
  justifyContent: "center",
  alignItems: "center",
  padding: 20,

  // 🔥 PURPLE BORDER
  borderWidth: 5,
  borderColor: "#6C63FF",
},

  popupText: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },

  smallText: {
    marginTop: 20,
    fontSize: 12,
    color: "#555",
  },

  shareButton: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 20,
    marginTop: 20,
    width: 250,
    alignItems: "center",
  },

  deleteButton: {
    backgroundColor: "red",
    padding: 15,
    borderRadius: 20,
    marginTop: 10,
    width: 250,
    alignItems: "center",
  },

  closeButton: {
    backgroundColor: "#999",
    padding: 15,
    borderRadius: 20,
    marginTop: 10,
    width: 250,
    alignItems: "center",
  },

  buttonText: {
    color: "black",
    fontWeight: "bold",
  },
});
