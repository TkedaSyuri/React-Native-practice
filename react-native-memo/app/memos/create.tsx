//メモ作成画面
import { router, useNavigation } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';
import { MemoInputForm } from '../../src/components/MemoInputForm';
import { KeyboardAvoidingView } from '@gluestack-ui/themed';
import { Indicator } from '../../src/components/Indicator';
import { useRecoilValue } from 'recoil';
import { selectedLabelIdState } from '../../src/recoils/selectedLabeledState';

export default function MemoCreateScreen() {
  const selectedLabelId = useRecoilValue(selectedLabelIdState);
  const navigation = useNavigation();

  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');

  const [visible, setVisible] = useState<boolean>(false);

  const handleCreatePress = () => {
    console.log(`メモにラベル${selectedLabelId}を設定します。`);

    setVisible(true);
    setTimeout(() => {
      setVisible(false);
    }, 3000);
    // router.back();
  };

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => {
        return <Button title="作成" onPress={handleCreatePress} />;
      }
    });
  }, []);

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding" keyboardVerticalOffset={100}>
      <MemoInputForm title={title} content={content} onTitleChange={setTitle} onContentChange={setContent} />
      <Indicator visible={visible} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff'
  }
});
