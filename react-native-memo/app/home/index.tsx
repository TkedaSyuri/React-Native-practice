//ホーム画面
import { ListItem } from '@rneui/themed';
import { router,useNavigation } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LabelListItem } from '../../src/components/LabelListItem';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useEffect } from 'react';
import {useRecoilState}  from "recoil"
import { selectedLabelIdState } from '../../src/recoils/selectedLabeledState';
import { LABEL_DATA } from '../../src/dummy_data/label_data';





export default function HomeScreen() {
const navigation = useNavigation();

const [selectedLabelId,setSelectedLabelId] = useRecoilState(selectedLabelIdState)

useEffect(()=>{
  navigation.setOptions({
    headerRight: ()=>{
     return <MaterialIcons name="new-label" size={24} color="black" onPress={handleAddLabelPress} />
    }
  })
},[])



  const handleAllMemoPress = () => {
    setSelectedLabelId(undefined);
    router.push({ pathname: '/memos' });
  };

  const handleLabelPress = (labelId: number) => {
    setSelectedLabelId(labelId)
   router.push({ pathname: '/memos' });
  };

  const handleAddLabelPress = () => {
    router.push({ pathname: '/labels/create' });
  };
  const handleEditPress = (labelId: number) => {
    router.push({ pathname: `/labels/${labelId}` });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingVertical: 40 }}>
        <ListItem bottomDivider onPress={handleAllMemoPress}>
          <ListItem.Content>
            <ListItem.Title>すべてのメモ</ListItem.Title>
          </ListItem.Content>
          <ListItem.Chevron />
        </ListItem>

        <Text style={styles.sectionText}>ラベル</Text>
        {LABEL_DATA.map(item => (
          <LabelListItem
            key={item.id}
            color={item.color}
            name={item.name}
            onPress={() => handleLabelPress(item.id)}
            onEditPress={() => handleEditPress(item.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFEFF4'
  },
  sectionText:{
  marginTop: 30,
  marginBottom: 10,
  marginLeft: 14,
  marginRight: 14,
  color: "#707070"
  },
});
