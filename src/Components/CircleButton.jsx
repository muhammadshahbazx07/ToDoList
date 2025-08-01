import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { useDarkTheme } from '../Context/ThemeProvider'

const CircleButton = ({onPress}) => {
    const theme = useDarkTheme();

  return (
     <TouchableOpacity
                style={{
                    position: 'absolute',
                    bottom: 50,
                    right: 30,
                    width: 80,
                    height: 80,
                    borderRadius: 45,
                    backgroundColor: theme.primary,
                    justifyContent: 'center',
                    alignItems: 'center',
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.1,
                    shadowRadius: 5,
                }}
                onPress={onPress}
            >
                <Text style={{
                    color: theme.white,
                    fontSize: 50,
                    fontWeight: '200',
                }}>
                    +
                </Text>
            </TouchableOpacity>
  )
}

export default CircleButton