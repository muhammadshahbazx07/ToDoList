import { useContext } from "react"
import { DARK_MODE } from "./DarkMode"
import { DarkTheme, LightTheme } from "../Constants/MyColors"

const useDarkTheme = () => {
    const { darkMode } = useContext(DARK_MODE);

    return darkMode ? DarkTheme : LightTheme;
}

export { useDarkTheme }

{/* <Text style={{
              color: theme.text
          }}>Hello</Text>

        <Button title={`change to ${!darkMode ? "Dark" : "Light"} `} onPress={() => setDarkMode(!darkMode)} /> */}