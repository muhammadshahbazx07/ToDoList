import React, { useContext, useState, useEffect } from 'react';
import { View, Text, Button, Modal, TextInput, Alert, ScrollView, TouchableOpacity } from 'react-native';
import { useDarkTheme } from '../../Context/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import { DARK_MODE } from '../../Context/DarkMode';
import AppStatusBar from '../../Components/AppStatusBar';
import CategoryCard from '../../Components/CategoryCard';
import CircleButton from '../../Components/CircleButton';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HomeScreen = () => {
    const theme = useDarkTheme();
    const { darkMode, setDarkMode } = useContext(DARK_MODE);
    const navigation = useNavigation();

    const [categories, setCategories] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [categoryName, setCategoryName] = useState('');

    useEffect(() => {
        loadCategories();
    }, []);

    const handleAddPress = () => {
        setModalVisible(true);
    };

    const handleSaveCategory = async () => {
        if (categoryName.trim() === '') {
            Alert.alert('Please enter a valid category name');
            return;
        }

        const newCategory = { name: categoryName };
        const updatedCategories = [...categories, newCategory];

        try {
            await AsyncStorage.setItem('categories', JSON.stringify(updatedCategories));
            setCategories(updatedCategories);
            setCategoryName('');
            setModalVisible(false);
        } catch (error) {
            console.error('Error saving category:', error);
        }
    };

    const handleCardPress = (categoryName) => {
        navigation.navigate('CATEGORYLIST_SCREEN', { categoryName });
    };

    const handleDeleteCategory = async (categoryToDelete) => {
        const updatedCategories = categories.filter(cat => cat.name !== categoryToDelete);

        try {
            await AsyncStorage.setItem('categories', JSON.stringify(updatedCategories));
            setCategories(updatedCategories);
            setModalVisible(false); 
        } catch (error) {
            console.error('Error deleting category:', error);
        }
    };


    const loadCategories = async () => {
        try {
            const storedCategories = await AsyncStorage.getItem('categories');
            if (storedCategories) {
                setCategories(JSON.parse(storedCategories));
            }
        } catch (error) {
            console.error('Error loading categories:', error);
        }
    };

    useEffect(() => {
        loadCategories();
    }, []);

    return (
        <View style={{
            backgroundColor: theme.background,
            height: '100%',
            width: '100%',
            padding: 20,
            position: 'relative',
        }}>
            <AppStatusBar />

            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                }}
            >
                {/* Title */}
                <Text
                    style={{
                        color: theme.text,
                        fontSize: 24,
                        fontWeight: 'bold',
                    }}
                >
                    ToDoList
                </Text>

                {/* Theme Toggle Button */}
                <TouchableOpacity
                    onPress={() => setDarkMode(!darkMode)}
                    style={{
                        paddingHorizontal: 14,
                        paddingVertical: 6,
                        backgroundColor: theme.surface,
                        borderRadius: 30,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.2,
                        shadowRadius: 2,
                        elevation: 5,
                    }}
                >
                    <Text
                        style={{
                            color: theme.text,
                            fontWeight: '600',
                            fontSize: 14,
                        }}
                    >
                        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
                    </Text>
                </TouchableOpacity>
            </View>




            <ScrollView
                style={{ flex: 1, marginTop: 20 }}
                contentContainerStyle={{ gap: 20, paddingBottom: 100 }}
                showsVerticalScrollIndicator={false}
            >
                {categories.map((category, index) => (
                    <CategoryCard
                        key={index}
                        title={category.name}
                        onPress={() => handleCardPress(category.name)}
                        onDelete={() => handleDeleteCategory(category.name)}

                    />
                ))}
            </ScrollView>


            <CircleButton onPress={handleAddPress} />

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
                        <TextInput
                            placeholder="Enter Name"
                            value={categoryName}
                            onChangeText={setCategoryName}
                            placeholderTextColor="#999"
                            style={{
                                width: '100%',
                                height: 60,
                                borderRadius: 10,
                                borderColor: '#aaa',
                                borderWidth: 0.5,
                                marginBottom: 20,
                                paddingLeft: 20,
                                backgroundColor: theme.background,
                                color: theme.text,
                                fontSize: 16,
                                elevation: 1,
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: 1 },
                                shadowOpacity: 0.1,
                                shadowRadius: 2,
                            }}
                        />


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
                                onPress={handleSaveCategory}
                                style={{
                                    paddingVertical: 10,
                                    paddingHorizontal: 35,
                                    backgroundColor: 'green',
                                    borderRadius: 10,
                                }}
                            >
                                <Text style={{ color: theme.white }}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default HomeScreen;
