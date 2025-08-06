import { Modal, ModalBackdrop, ModalContent, ModalHeader, ModalBody } from '@gluestack-ui/themed';
import { Heading, ModalCloseButton, Icon, CloseIcon } from '@gluestack-ui/themed';
import { StyleSheet } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { LabelTag } from './LabelTag';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text } from 'react-native';

type LabelListModalProps = {
  visible: boolean;
  title: string;
  data: { id: number; name: string; color: string }[];
  onPress: (labelId?: number) => void;
  onClose: () => void;
};

const LabelListModal: React.FC<LabelListModalProps> = props => {
  const { visible, title, data, onPress, onClose } = props;
  return (
    <Modal isOpen={visible} onClose={onClose}>
      <ModalBackdrop>
        <ModalContent style={styles.modalContent} backgroundColor='white' >
          <ModalHeader>
            <Heading size="lg">{title}</Heading>
            <ModalCloseButton>
              <Icon size="lg" as={CloseIcon} />
            </ModalCloseButton>
          </ModalHeader>
          <ModalBody>
            <TouchableOpacity style={{flexDirection:"row", alignItems: "center", marginVertical:5 }} onPress={()=>onPress(undefined)} >
              <MaterialCommunityIcons name="label-off" size={24} color={'gray'} />
              <Text style={{marginLeft: 5}}  >ラベル解除</Text>
            </TouchableOpacity>
            {data.map(label => (
              <TouchableOpacity key={label.id} style={{ marginVertical: 5 }} onPress={() => onPress(label.id)}>
                <LabelTag color={label.color} name={label.name} />
              </TouchableOpacity>
            ))}
          </ModalBody>
        </ModalContent>
      </ModalBackdrop>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContent: {
    justifyContent: 'center', // 垂直方向に中央
    alignSelf: 'center', // モーダル自体を中央配置
    marginTop: 'auto', // 余白を自動調整（中央配置に寄せる）
    marginBottom: 'auto',
    padding: 20
  }
});

export { LabelListModal };
