import Colors from '@/constants/AppColors';
import { useUsage } from '@/context/AppUsageContext';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Switch, Text, useColorScheme, View } from 'react-native';

export default function AppSelector() {
    const { usageStats, toggleAppBlock } = useUsage();
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    const getIcon = (iconName: string) => {
        switch (iconName) {
            case 'instagram': return 'logo-instagram';
            case 'youtube': return 'logo-youtube';
            case 'whatsapp': return 'logo-whatsapp';
            case 'chrome': return 'logo-chrome';
            case 'snapchat': return 'logo-snapchat';
            case 'telegram': return 'send'; // Ionicons doesn't have logo-telegram by default in some versions, 'send' is close
            case 'reddit': return 'logo-reddit';
            default: return 'apps';
        }
    };

    const getIconColor = (iconName: string) => {
        switch (iconName) {
            case 'instagram': return '#E1306C';
            case 'youtube': return '#FF0000';
            case 'whatsapp': return '#25D366';
            case 'chrome': return '#4285F4';
            case 'snapchat': return '#FFFC00';
            case 'telegram': return '#0088cc';
            case 'reddit': return '#FF4500';
            default: return '#666';
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.card, shadowColor: colors.text }]}>
            <Text style={[styles.title, { color: colors.text }]}>Apps to Block</Text>
            <Text style={[styles.subtitle, { color: colors.subtext }]}>
                Select apps that should follow the daily limit
            </Text>

            <View style={styles.list}>
                {usageStats.map((app) => (
                    <View key={app.id} style={[styles.row, { borderBottomColor: colors.border }]}>
                        <View style={styles.appInfo}>
                            <Ionicons
                                name={getIcon(app.iconName) as any}
                                size={24}
                                color={getIconColor(app.iconName)}
                                style={{ marginRight: 12 }}
                            />
                            <Text style={[styles.appName, { color: colors.text }]}>{app.name}</Text>
                        </View>
                        <Switch
                            value={app.isBlocked}
                            onValueChange={() => toggleAppBlock(app.id)}
                            trackColor={{ false: '#767577', true: colors.primary }}
                            thumbColor={app.isBlocked ? '#fff' : '#f4f3f4'}
                        />
                    </View>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        borderRadius: 16,
        marginBottom: 20,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        marginBottom: 16,
    },
    list: {

    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
    },
    appInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        width: 30,
        height: 30,
        marginRight: 12,
        resizeMode: 'contain',
    },
    appName: {
        fontSize: 16,
        fontWeight: '500',
    },
});
