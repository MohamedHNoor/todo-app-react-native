import useTheme from "@/hooks/useTheme";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const { toggleDarkMode } = useTheme();
  return (
    <View style={styles.container}>
      <Text style={styles.content}>Hello world</Text>
      <Text>This is a simple React Native app.</Text>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>Dark Mode</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor: "skyblue",
  },
  content: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
});
