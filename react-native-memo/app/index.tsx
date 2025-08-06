import { router } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View, Alert } from 'react-native';
import * as LabelService from '../src/services/labelService';
import * as MemoService from '../src/services/memoService';
import { getDbFilePath } from '../src/database/dbService';

export default function InitialScreen() {
  const initApp = async () => {
    try {
      await LabelService.createTable;
      await MemoService.createTable;

      console.log(getDbFilePath());

      router.replace('/home');
    } catch (err) {
      console.log('アプリの起動に失敗', err);
      Alert.alert('エラー', 'アプリの起動に失敗しました', [{ text: '再起動', onPress: initApp }]);
    }
  };

  useEffect(() => {
    initApp();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>アプリ起動中・・・</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFEFF4',
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold'
  }
});
