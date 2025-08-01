import React, { useState } from 'react';
import { TouchableOpacity, Text, Modal, View } from 'react-native';
import CheckBox from 'react-native-check-box';
import { WIDTH } from '../Context/Dimension';
import { useDarkTheme } from '../Context/ThemeProvider';

const CheckboxCard = ({ isChecked, title, onPress, onDelete }) => {
    const theme = useDarkTheme();
    const [modalVisible, setModalVisible] = useState(false);

    const handleLongPress = () => {
        setModalVisible(true);
    };

    return (
        <>
            <TouchableOpacity
                activeOpacity={0.6}
                style={{
                    backgroundColor: theme.surface,
                    width: '100%',
                    paddingHorizontal: 30,
                    paddingVertical: 15,
                    borderRadius: 10,
                    flexDirection: 'row',
                    alignItems: 'center',
                }}
                onPress={onPress}
                onLongPress={handleLongPress}
            >
                <CheckBox
                    isChecked={isChecked}
                    onClick={onPress}
                    checkBoxColor={theme.primary}
                />
                <Text
                    style={{
                        color: isChecked ? theme.text + '70' : theme.text,
                        fontSize: WIDTH * 0.04,
                        fontWeight: '300',
                        paddingHorizontal: 10,
                        textDecorationLine: isChecked ? 'line-through' : 'none',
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
                            Are you sure you want to delete this task?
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
                                onPress={() => {
                                    onDelete();
                                    setModalVisible(false); // modal bhi band ho jaye
                                }}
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

export default CheckboxCard;
