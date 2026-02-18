import { useAuth } from "@/lib/auth-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { Button, Text, TextInput, useTheme } from "react-native-paper";

export default function AuthScreen() {
    const [isSignUp, setisSignUp] = useState<boolean>(false);
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<string | null>("");
    const router = useRouter();

    const theme = useTheme();

    const { signUp, signIn } = useAuth();

    const handleAuth = async () => {
        if (!email || !password) {
            setError("Please fill in all fields");
            return;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters long");
            return;
        }

        if(isSignUp) {
            const error =  await signUp(email, password);
            if (error) {
                setError(error);
                return;
            }

           
        }else {
             const error =  await signIn(email, password);
            if (error) {
                setError(error);
                return;
            }
             router.replace("/")
        }

        

        setError(null);
    }
    const handleSwitchMode = () => {
        setisSignUp((prev) => !prev);
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}>

            <View style={styles.content}>
                <Text variant="headlineMedium" style={styles.title}>{isSignUp ? "Create Account" : "Welcome Back"}</Text>

                <TextInput
                    style={styles.input}
                    label={"Email"}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    placeholder="example@gmail.com"
                    mode="outlined"
                    onChangeText={setEmail}
                />

                <TextInput
                    style={styles.input}
                    label={"Password"}
                    autoCapitalize="none"
                    secureTextEntry
                    mode="outlined"
                    onChangeText={setPassword}
                />

                {error && (
                    <Text style={{ color: theme.colors.error }}>{error}</Text>
                )}

                <Button
                    onPress={handleAuth}
                    style={styles.button}
                    mode="contained">{isSignUp ? "Sign Up" : "Sign In"}</Button>

                <Button
                    style={styles.SwitchModeButton}
                    mode="text" onPress={handleSwitchMode}>
                    {isSignUp ? "Already have an account? Sign In"
                        : "Don't have an account? Sign Up"}</Button>
            </View>
        </KeyboardAvoidingView>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "f5f5f5",
    },

    content: {
        flex: 1,
        padding: 16,
        justifyContent: "center",

    },
    title: {
        textAlign: "center",
        marginBottom: 24,
    },
    input: {
        marginBottom: 16,
    },
    button: {
        marginTop: 8,
    },
    SwitchModeButton: {
        marginTop: 16,
    }
})




