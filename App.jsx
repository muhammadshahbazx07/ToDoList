import { View, Text, useColorScheme } from 'react-native'
import React, { useState } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { DARK_MODE } from './src/Context/DarkMode'
import SplashScreen from './src/Modules/Splash/SplashScreen'
import HomeScreen from './src/Modules/Home/HomeScreen'
import CategoryListScreen from './src/Modules/Home/CategoryListScreen'

const Stack = createStackNavigator();

const App = () => {
  // { DarkMOde }
  const colorScheme = useColorScheme();
  const [darkMode, setDarkMode] = useState(colorScheme === 'dark');
  
  return (
    <DARK_MODE.Provider value={{ darkMode, setDarkMode }}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name='SPLASH_SCREEN' component={SplashScreen} />
          <Stack.Screen name='HOME_SCREEN' component={HomeScreen} />
          <Stack.Screen name='CATEGORYLIST_SCREEN' component={CategoryListScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </DARK_MODE.Provider>
  )
}

export default App