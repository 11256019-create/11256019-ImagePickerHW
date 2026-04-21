import React, { useState } from 'react';
import { Button, Image, View, StyleSheet, Text } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function App() {
  // 宣告一個 state 來儲存選擇後的圖片 uri
  const [imageUri, setImageUri] = useState(null);

  // 定義開啟相簿並選擇圖片的函式
  const pickImage = async () => {
    // 呼叫 ImagePicker 的 API 開啟相簿
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images, // 限定只能選圖片
      allowsEditing: true, // 允許使用者在選擇後裁切圖片
      aspect: [4, 3],      // 裁切的比例
      quality: 1,          // 最高畫質
    });

    // 如果使用者沒有取消選擇，就將圖片的 uri 存入 state
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      {/* 判斷：如果有圖片 uri 就顯示 Image 元件，否則顯示提示文字 */}
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.image} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={{ color: '#888' }}>尚未選擇圖片</Text>
        </View>
      )}

      {/* 觸發選取圖片的按鈕 */}
      <Button title="選擇圖片" onPress={pickImage} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  image: {
    width: 300,
    height: 300,
    marginBottom: 20,
    borderRadius: 10,
  },
  placeholder: {
    width: 300,
    height: 300,
    marginBottom: 20,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  }
});