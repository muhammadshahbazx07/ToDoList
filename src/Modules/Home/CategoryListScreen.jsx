import { View, Text, StatusBar, TouchableOpacity, Modal, TextInput, ScrollView, Image } from 'react-native'
import React, { useContext, useState, useEffect } from 'react'
import { useDarkTheme } from '../../Context/ThemeProvider'
import { DARK_MODE } from '../../Context/DarkMode'
import { WIDTH } from '../../Context/Dimension'
import CheckboxCard from '../../Components/CheckBoxCard'
import AsyncStorage from '@react-native-async-storage/async-storage'
import CircleButton from '../../Components/CircleButton'

const CategoryListScreen = ({ route, navigation }) => {
    const theme = useDarkTheme()
    const { darkMode } = useContext(DARK_MODE)
    const { categoryName } = route.params

    const [isModalVisible, setIsModalVisible] = useState(false)
    const [inputValue, setInputValue] = useState('')
    const [items, setItems] = useState([])
    const [checkedItems, setCheckedItems] = useState({})

    const storageKey = `@category_items_${categoryName}`

    useEffect(() => {
        loadItems()
    }, [])

    const loadItems = async () => {
        try {
            const storedData = await AsyncStorage.getItem(storageKey)
            if (storedData) {
                const parsed = JSON.parse(storedData)
                setItems(parsed.items || [])
                setCheckedItems(parsed.checked || {})
            }
        } catch (err) {
            console.error('Error loading category items:', err)
        }
    }

    const saveItems = async (newItems, newChecked) => {
        try {
            await AsyncStorage.setItem(
                storageKey,
                JSON.stringify({ items: newItems, checked: newChecked })
            )
        } catch (err) {
            console.error('Error saving category items:', err)
        }
    }

    const handleAddItem = () => {
        if (inputValue.trim() !== '') {
            const updatedItems = [...items, inputValue.trim()]
            const updatedChecked = { ...checkedItems, [updatedItems.length - 1]: false }

            setItems(updatedItems)
            setCheckedItems(updatedChecked)
            setInputValue('')
            setIsModalVisible(false)

            saveItems(updatedItems, updatedChecked)
        }
    }

    const deleteItem = (indexToDelete) => {
        const updatedItems = items.filter((_, idx) => idx !== indexToDelete);
        const updatedChecked = { ...checkedItems };
        delete updatedChecked[indexToDelete];

        // Rebuild checked keys with correct indexes
        const rebuiltChecked = {};
        updatedItems.forEach((_, idx) => {
            rebuiltChecked[idx] = updatedChecked[idx] || false;
        });

        setItems(updatedItems);
        setCheckedItems(rebuiltChecked);
        saveItems(updatedItems, rebuiltChecked);
    };


    const toggleCheckbox = (index) => {
        const updatedChecked = {
            ...checkedItems,
            [index]: !checkedItems[index]
        }

        setCheckedItems(updatedChecked)
        saveItems(items, updatedChecked)
    }

    return (
        <View style={{ backgroundColor: theme.background, flex: 1 }}>
            <StatusBar
                backgroundColor={theme.primary}
                barStyle={darkMode ? 'light-content' : 'dark-content'}
            />

            {/* Header */}
            <View
  style={{
    backgroundColor: theme.primary,
    paddingTop: 20,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  }}
>
  {/* Back Button */}
  <TouchableOpacity
    onPress={() => navigation.goBack()}
    style={{
      position: 'absolute',
      left: 10,
      padding: 8,
    }}
  >
    <Image
      source={require('../../Assets/back.png')}
      style={{ width: 24, height: 24, tintColor: theme.white }}
      resizeMode='contain'
    />
  </TouchableOpacity>

  {/* Center Title */}
  <Text style={{ color: theme.white, fontSize: 24 }}>
    {categoryName}
  </Text>
</View>

            {/* List */}
            <ScrollView style={{ padding: 20 }}>
                {items.map((item, index) => (
                    <View key={index} style={{ marginBottom: 10 }}>
                        <CheckboxCard
                            isChecked={checkedItems[index] || false}
                            onPress={() => toggleCheckbox(index)}
                            title={item}
                            onDelete={() => deleteItem(index)}
                        />
                    </View>
                ))}
            </ScrollView>

            <CircleButton onPress={() => setIsModalVisible(true)} />

            <Modal
                visible={isModalVisible}
                animationType='fade'
                transparent={true}
            >
                <View
                    style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                        backgroundColor: 'rgba(0,0,0,0.4)',
                        paddingHorizontal: 20, // prevent overflow on small screens
                    }}
                >
                    <View
                        style={{
                            backgroundColor: theme.surface,
                            padding: 20,
                            borderRadius: 10,
                            width: '100%',
                            maxWidth: 400, // limit modal width to keep it centered on large screens
                        }}
                    >
                        <Text style={{
                            color: theme.text,
                            fontSize: 18,
                            marginBottom: 10,
                            textAlign: 'center', // optional for better heading alignment
                        }}>
                            Enter item for {categoryName}
                        </Text>

                        <TextInput
                            placeholder='Type here...'
                            placeholderTextColor={theme.text + '80'}
                            value={inputValue}
                            onChangeText={setInputValue}
                            style={{
                                height: 120,
                                borderColor: '#aaa',
                                borderWidth: 1,
                                borderRadius: 10,
                                color: theme.text,
                                textAlignVertical: 'top',
                                padding: 10,
                                marginBottom: 20
                            }}
                            multiline
                        />

                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <TouchableOpacity
                                onPress={() => setIsModalVisible(false)}
                                style={{
                                    flex: 1,
                                    paddingVertical: 10,
                                    backgroundColor: theme.background,
                                    borderRadius: 10,
                                    marginRight: 10,
                                    alignItems: 'center',
                                }}
                            >
                                <Text style={{ color: theme.text }}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={handleAddItem}
                                style={{
                                    flex: 1,
                                    paddingVertical: 10,
                                    backgroundColor: 'green',
                                    borderRadius: 10,
                                    marginLeft: 10,
                                    alignItems: 'center',
                                }}
                            >
                                <Text style={{ color: theme.white }}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>


        </View>
    )
}

export default CategoryListScreen
