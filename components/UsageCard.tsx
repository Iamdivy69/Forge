
import { theme } from '@/constants/theme';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type UsageCardProps = {
    name: string;
    usageTime: number;
    iconName: string;
    category: string;
};

export default function UsageCard({ name, usageTime, iconName, category }: UsageCardProps) {
    return (
        <View style={styles.card}>
            <View style={styles.iconContainer}>
                <FontAwesome name={iconName as any} size={24} color={theme.colors.primary} />
            </View>
            <View style={styles.info}>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.category}>{category}</Text>
            </View>
            <View style={styles.stats}>
                <Text style={styles.time}>{usageTime} min</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    iconContainer: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f4f8',
        borderRadius: 8,
        marginRight: 15,
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    category: {
        fontSize: 12,
        color: '#666',
        textTransform: 'capitalize',
    },
    stats: {
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    time: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
});
