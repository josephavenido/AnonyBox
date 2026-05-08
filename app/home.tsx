import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

import {
  getAuth,
  signOut,
} from "firebase/auth";

import { useRouter } from "expo-router";

import {
  getFirestore,
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";

import {
  useEffect,
  useState,
  useRef,
} from "react";

import * as Clipboard from "expo-clipboard";

import * as ImagePicker from "expo-image-picker";

import * as Sharing from "expo-sharing";

import ViewShot from "react-native-view-shot";

import app from "../firebase.js";

export default function Home() {
  const user = getAuth(app).currentUser;

  const auth = getAuth(app);

  const router = useRouter();

  const db = getFirestore(app);

  const [username, setUsername] =
    useState("");

  const [profileImage, setProfileImage] =
    useState<string | null>(null);

  const viewShotRef = useRef<any>(null);

  useEffect(() => {
    const fetchUser = async () => {
      if (!user) return;

      const q = query(
        collection(db, "users"),
        where("uid", "==", user.uid)
      );

      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        setUsername(
          snapshot.docs[0].data().username
        );
      }
    };

    fetchUser();
  }, []);

  // 🔥 SHAREABLE LINK
  const link =
`https://meek-longma-a20ff9.netlify.app/send?username=${username}`;

  // COPY
  const copyLink = () => {
    Clipboard.setStringAsync(link);

    alert("Link copied!");
  };

  // 🔥 SHARE STORY
  const shareStory = async () => {
    try {
      if (!viewShotRef.current) return;

      const uri =
        await viewShotRef.current.capture();

      await Sharing.shareAsync(uri);
    } catch (error) {
      alert("Error sharing story");
    }
  };

  // PROFILE IMAGE
  const pickImage = async () => {
    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes:
          ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

    if (!result.canceled) {
      setProfileImage(
        result.assets[0].uri
      );
    }
  };

  // LOGOUT
  const handleLogout = async () => {
    try {
      await signOut(auth);

      router.replace("/login");
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <View style={styles.container}>

      {/* PROFILE */}
      <TouchableOpacity
        onPress={pickImage}
      >
        {profileImage ? (
          <Image
            source={{ uri: profileImage }}
            style={styles.profile}
          />
        ) : (
          <View style={styles.profilePlaceholder}>
            <Text style={{ color: "white" }}>
              Add Photo
            </Text>
          </View>
        )}
      </TouchableOpacity>

      <Text style={styles.editText}>
        Profile
      </Text>

      <Text style={styles.title}>
        AnonyBox 💬
      </Text>

      <Text style={styles.username}>
        @{username}
      </Text>

      {/* LINK CARD */}
      <TouchableOpacity style={styles.card}>
        <Text selectable>{link}</Text>
      </TouchableOpacity>

      {/* COPY */}
      <TouchableOpacity
        style={styles.button}
        onPress={copyLink}
      >
        <Text style={styles.buttonText}>
          Copy Link 📋
        </Text>
      </TouchableOpacity>

      {/* SHARE STORY */}
      <TouchableOpacity
        style={styles.shareButton}
        onPress={shareStory}
      >
        <Text style={styles.shareText}>
          Share to Story 📸
        </Text>
      </TouchableOpacity>

      {/* INBOX */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/inbox")}
      >
        <Text style={styles.buttonText}>
          Inbox 💌
        </Text>
      </TouchableOpacity>

      {/* LOGOUT */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>
          Logout 🚪
        </Text>
      </TouchableOpacity>

      {/* 🔥 HIDDEN STORY CARD */}
      <View style={{ position: "absolute", top: -1000 }}>
        <ViewShot
          ref={viewShotRef}
          options={{ format: "png", quality: 1 }}
        >
          <View style={styles.storyCard}>
            <Text style={styles.storyTitle}>
              send me anonymous messages! 💌
            </Text>

            <Text style={styles.storyText}>
              ADD LINK HERE
            </Text>
          </View>
        </ViewShot>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6C63FF",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  // PROFILE
  profile: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 10,
    borderWidth: 3,
    borderColor: "white",
  },

  profilePlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#999",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  editText: {
    color: "white",
    marginBottom: 20,
  },

  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 10,
  },

  username: {
    color: "white",
    marginBottom: 20,
    fontSize: 18,
  },

  // LINK CARD
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 20,
    width: "100%",
    marginBottom: 15,
  },

  // BUTTONS
  button: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 20,
    width: "100%",
    alignItems: "center",
    marginVertical: 5,
  },

  buttonText: {
    fontWeight: "bold",
  },

  // SHARE BUTTON
  shareButton: {
    backgroundColor: "#ffcc00",
    padding: 15,
    borderRadius: 20,
    width: "100%",
    alignItems: "center",
    marginVertical: 5,
  },

  shareText: {
    fontWeight: "bold",
    color: "black",
  },

  // LOGOUT
  logoutButton: {
    backgroundColor: "#ff4d4d",
    padding: 15,
    borderRadius: 20,
    width: "100%",
    alignItems: "center",
    marginTop: 20,
  },

  logoutText: {
    color: "white",
    fontWeight: "bold",
  },

  // 🔥 STORY CARD
  storyCard: {
    backgroundColor: "#ff5f6d",
    padding: 40,
    borderRadius: 35,
    width: 320,
    height: 320,
    justifyContent: "center",
    alignItems: "center",

    // 💜 PURPLE BORDER
    borderWidth: 6,
    borderColor: "#6C63FF",
  },

  storyTitle: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  storyText: {
    color: "white",
    fontSize: 18,
    textAlign: "center",
  },
});