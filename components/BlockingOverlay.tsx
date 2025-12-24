import { theme } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

interface BlockingOverlayProps {
    onUnlock: () => void;
}

export default function BlockingOverlay({ onUnlock }: BlockingOverlayProps) {
    const router = useRouter();

    const handleUnlock = () => {
        onUnlock(); // Stop monitoring/reset distraction
        router.replace('/(tabs)/learn'); // Redirect to learn
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Limit Exceeded!</Text>
                <Text style={styles.message}>
                    You have reached your daily limit for this app. It's time to focus on something productive.
                </Text>

                <TouchableOpacity style={styles.button} onPress={handleUnlock}>
                    <Text style={styles.buttonText}>Go to Learn</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 24,
        position: 'absolute',
        top: 0,
        left: 0,
        width: width,
        height: height,
        backgroundColor: 'rgba(0,0,0,0.95)', // High opacity dark background
        zIndex: 9999, // Ensure it's on top of everything
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        backgroundColor: '#fff',
        padding: 30,
        borderRadius: 20,
        alignItems: 'center',
        width: '90%',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#ff6b6b',
        marginBottom: 15,
    },
    message: {
        fontSize: 16,
        color: '#333',
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 24,
    },
    button: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 30,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
