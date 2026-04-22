import { useState } from "react";
import { Text, View, StyleSheet, Button, Image } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Camera } from "expo-camera";
import * as MediaLibrary from "expo-media-library";

export default function Index() {
  const [image, setImage] = useState<string | null>(null);

  // OPEN CAMERA
  const openCamera = async () => {
    const permission = await Camera.requestCameraPermissionsAsync();

    if (!permission.granted) {
      alert("Camera permission is required");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // OPEN GALLERY
  const openGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Media library permission is required");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  }

  // SAVE TO GALLERY
  const saveToGallery = async () => {
    if (!image) {
      alert("Pilih atau ambil gambar terlebih dahulu!");
      return;
    }

    try {
      // Permission untuk mengakses media library
      const permission = await MediaLibrary.requestPermissionsAsync(true);

      if (!permission.granted) {
        alert("Aplikasi butuh izin untuk menyimpan ke gallery Anda.");
        return;
      }

      // Menyimpan gambar ke gallery
      await MediaLibrary.saveToLibraryAsync(image);
      alert("Gambar berhasil disimpan ke gallery!");
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan saat menyimpan gambar ke gallery.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Nathan Alaire Pranata - 00000077855
      </Text>

      <View style={styles.button}>
        <Button title="OPEN CAMERA" onPress={openCamera} />
      </View>
      <View style={styles.button}>
        <Button title="OPEN GALLERY" onPress={openGallery} />
      </View>

      {image && (
        <>
          <Image source={{ uri: image }} style={styles.image} />
          <View style={[styles.button, { marginTop: 15 }]}>
            <Button title="SAVE TO GALLERY" color="#2196F3" onPress={saveToGallery} />
          </View>
        </>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    marginBottom: 10,
  },
  button: {
    marginVertical: 5,
    width: 150,
  },
  image: {
    width: 250,
    height: 200,
    marginTop: 20,
  },
});
