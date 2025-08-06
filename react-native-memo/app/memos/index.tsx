//メモ一覧画面
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import { LabelTag } from '../../src/components/LabelTag';
import { MemoListItem } from '../../src/components/MemoListItem';
import { useEffect, useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { LabelListModal } from '../../src/components/LabelListModal';
import { useRecoilValue } from 'recoil';
import { selectedLabelIdState } from '../../src/recoils/selectedLabeledState';
import { LABEL_DATA } from '../../src/dummy_data/label_data';
import { MEMO_DATA } from '../../src/dummy_data/memo_data';
import { Label } from '../../src/types/label';
import { Memo } from '../../src/types/memo';

export default function MemoListScreen() {
  const [isLabelListModalVisible, setIsLabelListModalVisible] = useState<boolean>(false);
  const [labels, setLabels] = useState<Label[]>([]);
  const [memos, setMemos] = useState<Memo[]>([]);

  const selectedLabelId = useRecoilValue(selectedLabelIdState);
  const selectedLabel = labels.find(label => label.id === selectedLabelId);

  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => {
        return <Feather name="edit" size={24} color="black" onPress={handleCreatePress} />;
      }
    });
  }, []);

  useEffect(() => {
    const labels = LABEL_DATA;
    setLabels(labels);

    const filteredMemos = selectedLabelId ? MEMO_DATA.filter(memo => memo.labelId === selectedLabelId) : MEMO_DATA;
    setMemos(filteredMemos);
  }, []);

  const handleCreatePress = () => {
    router.push({ pathname: '/memos/create' });
  };
  const handleMemoPress = (memoId: string) => {
    router.push({ pathname: `/memos/${memoId}` });
  };

  const handleMemoLongPress = (memoId: string) => {
    console.log(`メモが長押しされました${memoId}`);
    setIsLabelListModalVisible(true);
  };

  const handleMemoDeletePress = (memoId: string) => {
    console.log('メモが削除されました');
  };

  const handleLabelPress = (labelId?: number) => {
    console.log('ラベルが押されました', labelId);
    setIsLabelListModalVisible(true);
  };

  const handleCloseLabelModal = () => {
    setIsLabelListModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <FlatList
        ListHeaderComponent={
          selectedLabel ? (
            <View style={{ margin: 10 }}>
              <LabelTag color={selectedLabel.color} name={selectedLabel.name} />
            </View>
          ) : null
        }
        contentContainerStyle={{ paddingBottom: 100 }}
        data={memos}
        renderItem={({ item }) => (
          <MemoListItem
            name={item.title}
            content={item.content}
            onPress={() => handleMemoPress(item.id)}
            onLongPress={() => handleMemoLongPress(item.id)}
            onDeletePress={() => handleMemoDeletePress(item.id)}
            label={selectedLabelId ? undefined :labels.find(label => label.id === item.labelId)}
          />
        )}
        keyExtractor={item => item.id}
      />
      <LabelListModal
        visible={isLabelListModalVisible}
        title="ラベル設定"
        data={labels}
        onPress={handleLabelPress}
        onClose={handleCloseLabelModal}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFEFF4'
  }
});
