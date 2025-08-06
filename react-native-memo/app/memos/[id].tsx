//メモ修正画面
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View, Button } from 'react-native';
import { MemoInputForm } from '../../src/components/MemoInputForm';
import { KeyboardAvoidingView } from '@gluestack-ui/themed';
import { useEffect, useState } from 'react';

import { MEMO_DATA } from '../../src/dummy_data/memo_data';

export default function MemoEditScreen() {
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');

  const { id } = useLocalSearchParams();

  useEffect(() => {
    const memo = MEMO_DATA.find(memo => memo.id === id);
    if (memo) {
      setTitle(memo.title);
      setContent(memo.content);
    }
  }, [id]);

  const handleSavePress = () => {
    router.back();
  };
  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding" keyboardVerticalOffset={100}>
      <MemoInputForm title={title} content={content} onTitleChange={setTitle} onContentChange={setContent} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff'
  }
});
