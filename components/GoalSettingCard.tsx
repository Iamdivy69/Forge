import Colors from '@/constants/AppColors';
import { theme } from '@/constants/theme';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, useColorScheme } from 'react-native';

interface GoalSettingCardProps {
    dailyGoal: number;
    setDailyGoal: (minutes: number) => void;
}

export default function GoalSettingCard({ dailyGoal, setDailyGoal }: GoalSettingCardProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const [customInput, setCustomInput] = useState('');

    const renderPreset = (minutes: number) => (
        <TouchableOpacity
            key={minutes}
            style={[
                styles.presetButton,
                dailyGoal === minutes && styles.activePreset,
                {
                    backgroundColor: dailyGoal === minutes ? theme.colors.primary : colors.background,
                    borderColor: colors.border
                }
            ]}
            onPress={() => setDailyGoal(minutes)}
        >
            <Text style={[
                styles.presetText,
                { color: dailyGoal === minutes ? '#fff' : colors.text }
            ]}>
                {minutes}m
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: colors.card, shadowColor: colors.text }]}>
            <Text style={[styles.title, { color: colors.text }]}>Daily Usage Goal</Text>

            <Text style={[styles.subtitle, { color: colors.subtext }]}>
                Choose a preset or set a custom limit
            </Text>

            <View style={styles.presetsRow}>
                {[30, 60, 90, 120].map(renderPreset)}
            </View>

            <View style={[styles.inputContainer, { borderColor: colors.border, backgroundColor: colors.background }]}>
                <TextInput
                    style={[styles.input, { color: colors.text }]}
                    placeholder="Custom (e.g. 45)"
                    placeholderTextColor={colors.subtext}
                    keyboardType="numeric"
                    value={customInput}
                    onChangeText={setCustomInput}
                    onSubmitEditing={() => {
                        const val = parseInt(customInput);
                        if (!isNaN(val) && val > 0) {
                            setDailyGoal(val);
                            setCustomInput('');
                        }
                    }}
                />
                <TouchableOpacity
                    style={[styles.setButton, { backgroundColor: theme.colors.secondary }]}
                    onPress={() => {
                        const val = parseInt(customInput);
                        if (!isNaN(val) && val > 0) {
                            setDailyGoal(val);
                            setCustomInput('');
                        }
                    }}
                >
                    <Text style={styles.setButtonText}>Set</Text>
                </TouchableOpacity>
            </View>

            <Text style={[styles.currentStatus, { color: theme.colors.primary }]}>
                Current Goal: {dailyGoal} minutes
            </Text>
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
    presetsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    presetButton: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 20,
        borderWidth: 1,
        minWidth: 60,
        alignItems: 'center',
    },
    activePreset: {
        borderWidth: 0,
    },
    presetText: {
        fontWeight: '600',
        fontSize: 14,
    },
    inputContainer: {
        flexDirection: 'row',
        borderWidth: 1,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 12,
    },
    input: {
        flex: 1,
        padding: 12,
        fontSize: 16,
    },
    setButton: {
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    setButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    currentStatus: {
        textAlign: 'center',
        fontSize: 14,
        fontWeight: '600',
    }
});
