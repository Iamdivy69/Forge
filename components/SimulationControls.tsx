import Colors from '@/constants/AppColors';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, useColorScheme } from 'react-native';

interface SimulationControlsProps {
    isMonitoring: boolean;
    startMonitoring: () => void;
    stopMonitoring: () => void;
    simulateUsageIncrease: (appId: string, amount: number) => void;
}

export default function SimulationControls({
    isMonitoring,
    startMonitoring,
    stopMonitoring,
    simulateUsageIncrease
}: SimulationControlsProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const [expanded, setExpanded] = useState(false);

    if (!expanded) {
        return (
            <TouchableOpacity
                style={[styles.collapsedHeader, { backgroundColor: colors.card }]}
                onPress={() => setExpanded(true)}
            >
                <Text style={[styles.headerText, { color: colors.subtext }]}>Show Developer Controls</Text>
            </TouchableOpacity>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: colors.text }]}>Simulation Tools</Text>
                <TouchableOpacity onPress={() => setExpanded(false)}>
                    <Text style={{ color: colors.tint }}>Hide</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={[
                    styles.mainButton,
                    { backgroundColor: isMonitoring ? '#ff6b6b' : '#4ecdc4' }
                ]}
                onPress={isMonitoring ? stopMonitoring : startMonitoring}
            >
                <Text style={styles.mainButtonText}>
                    {isMonitoring ? "STOP Realtime Sim" : "START Realtime Sim"}
                </Text>
            </TouchableOpacity>

            <Text style={[styles.hint, { color: colors.subtext }]}>
                {isMonitoring ? "⏳ Time is increasing automatically..." : "ℹ️ Press Start to simulate app usage being tracked"}
            </Text>

            <View style={styles.divider} />

            <Text style={[styles.subtitle, { color: colors.subtext }]}>Manual Adjustments</Text>
            <TouchableOpacity
                style={[styles.debugButton, { backgroundColor: colors.background }]}
                onPress={() => simulateUsageIncrease('1', 10)}
            >
                <Text style={[styles.debugText, { color: colors.text }]}>+10m to Social Media</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 20,
        borderStyle: 'dashed',
    },
    collapsedHeader: {
        padding: 12,
        alignItems: 'center',
        marginBottom: 20,
        borderRadius: 8,
    },
    headerText: {
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    title: {
        fontWeight: 'bold',
        fontSize: 14,
        textTransform: 'uppercase',
    },
    subtitle: {
        fontSize: 12,
        marginBottom: 8,
        fontWeight: '600',
    },
    mainButton: {
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 8,
    },
    mainButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    hint: {
        fontSize: 11,
        textAlign: 'center',
        marginBottom: 15,
    },
    divider: {
        height: 1,
        backgroundColor: '#eee',
        marginBottom: 15,
    },
    debugButton: {
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#eee',
    },
    debugText: {
        fontSize: 12,
        fontWeight: '500',
    },
});
