import { useAuth } from "@/lib/auth-context";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "react-native-paper";

export default function Index() {
  const {signOut} = useAuth();
  return (
    <View
      style={styles.view}
    >
      <Text>This is the home page</Text>
      <Button mode="text" onPress={signOut} icon={"logout"} >SignOut</Button> 
    </View>
  );
}


const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  navButton: {
    width: 100,
    height: 40,
    backgroundColor: "lightblue",
    textAlign: "center",
    justifyContent: "center",
    alignContent: "center",
    textAlignVertical: "center",
    borderRadius: 8,
  }
})