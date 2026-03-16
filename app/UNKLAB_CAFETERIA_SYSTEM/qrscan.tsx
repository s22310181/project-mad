import { Camera, CameraView } from "expo-camera";
import React, { useContext, useEffect, useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { UserContext } from "../_layout";

const QRScan = () => {
  // state menyimpan status izin kamera (boolean T/F atau null)
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  // dipanggil untuk mencegah scan kedua kali, jika true maka scan berikutnya tidak akan diproses
  const [scanned, setScanned] = useState(false);
  // state untuk mengontrol kamera aktif atau tidak, defaultnya false
  const [scanning, setScanning] = useState(false);
  
  const userContext = useContext(UserContext);

  const addScan = useMutation(api.scans.addScan);
  const userScans = useQuery(api.scans.getScansByUser, userContext?.user ? { userId: userContext.user._id as Id<"users"> } : "skip");

  const expectedCode = "12345678";

  useEffect(() => {
    const getCameraPermissions = async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    };

    getCameraPermissions();
  }, []);

  const handleBarCodeScanned = async ({ type, data }: { type: string; data: string }) => {

    setScanned(true);
    setScanning(false);

    if (!userContext?.user) {
      Alert.alert("Error", "No logged in user.");
      return;
    }

    // check if user already scanned today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayTimestamp = today.getTime();

    const hasScannedToday = userScans?.some(scan => scan.timestamp >= todayTimestamp);

    if (hasScannedToday) {
      Alert.alert("Error", "Anda sudah melakukan scan hari ini.");
      return;
    }

    if (data === expectedCode) {
      try {
        await addScan({ userId: userContext.user._id as Id<"users">, timestamp: Date.now() });
        Alert.alert("Success", `Berhasil! Scan dicatat untuk ${userContext.user.name}`);
      } catch (error) {
        console.error("addScan error", error);
        Alert.alert("Error", "Gagal menyimpan scan.");
      }
    } else {
      Alert.alert("Error", "QR Code tidak valid.");
    }
  };

  const startScanning = () => {
    setScanned(false);
    setScanning(true);
  };

  const stopScanning = () => {
    setScanning(false);
  };

  if (hasPermission === null) {
    return <Text>Requesting for camera permission</Text>;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SCAN ABSENSI DINING</Text>

      {!scanning ? (
        <Button title="Start Scanning" onPress={startScanning} />
      ) : (
        <>
          <CameraView
            onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
            barcodeScannerSettings={{
              barcodeTypes: ["qr"],
            }}
            style={StyleSheet.absoluteFillObject}
          />
          <Button title="Stop Scanning" onPress={stopScanning} />
        </>
      )}

      {scanned && (
        <Button title="Scan Again" onPress={startScanning} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
  flex: 1,
  padding: 24,
  paddingTop: 80,
  gap: 12,
},
  title: {
  fontSize: 32,
  alignSelf: "center",
  fontWeight: "700",
  marginTop: 40
}
});

export default QRScan;


