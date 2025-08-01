import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  Alert,
  Modal,
  View,
  Pressable
} from 'react-native';
import { useDarkTheme } from '../Context/ThemeProvider';
import { WIDTH } from '../Context/Dimension';

const CategoryCard = ({ title, onPress, onDelete }) => {
  const theme = useDarkTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const handleLongPress = () => {
    setModalVisible(true);
  };

  return (
    <>
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={onPress}
        onLongPress={handleLongPress}
        style={{
          backgroundColor: theme.surface,
          width: '100%',
          paddingHorizontal: 30,
          paddingVertical: 30,
          borderRadius: 20,
        }}
      >
        <Text
          style={{
            color: theme.text,
            fontSize: WIDTH * 0.06,
            fontWeight: '200',
          }}
        >
          {title}
        </Text>
      </TouchableOpacity>

      {/* Confirm Delete Modal */}
      <Modal
        animationType='fade'
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0,0,0,0.4)',
        }}>
          <View style={{
            backgroundColor: theme.surface,
            padding: 25,
            borderRadius: 15,
            width: '80%',
            alignItems: 'center',
          }}>
            <Text style={{
              color: theme.text,
              fontSize: WIDTH * 0.045,
              fontWeight: '300',
              marginBottom: 20,
              textAlign: 'center'
            }}>
              Are you sure you want to delete this category?
            </Text>

            <View style={{ flexDirection: 'row', gap: 20 }}>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={{
                  paddingVertical: 10,
                  paddingHorizontal: 30,
                  backgroundColor: theme.background,
                  borderRadius: 10,
                }}
              >
                <Text style={{ color: theme.text }}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={onDelete}
                style={{
                  paddingVertical: 10,
                  paddingHorizontal: 30,
                  backgroundColor: 'red',
                  borderRadius: 10,
                }}
              >
                <Text style={{ color: theme.white }}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default CategoryCard;
