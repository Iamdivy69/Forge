import Colors from '@/constants/AppColors';
import React from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';

type AnalysisChartProps = {
    data: number[];
    labels: string[];
    period: 'Weekly' | 'Monthly';
};

export default function AnalysisChart({ data, labels, period }: AnalysisChartProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    const maxValue = Math.max(...data, 1); // Avoid division by zero

    const Bar = ({ value, label }: { value: number, label: string }) => {
        const heightPercentage = (value / maxValue) * 100;
        // Cap height at 100% and min height at 5% for visibility
        const barHeight = Math.max(heightPercentage, 5);

        return (
            <View style={styles.barContainer}>
                <View style={styles.barWrapper}>
                    <View
                        style={[
                            styles.bar,
                            {
                                height: `${barHeight}%`,
                                backgroundColor: value > 120 ? '#ff6b6b' : colors.primary, // Red if over 2 hours (mock threshold)
                                opacity: 0.9
                            }
                        ]}
                    />
                </View>
                <Text style={[styles.label, { color: colors.subtext }]}>{label}</Text>
                <Text style={[styles.value, { color: colors.text }]}>{value}m</Text>
            </View>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.card, shadowColor: colors.text }]}>
            <Text style={[styles.title, { color: colors.text }]}>{period} Analysis</Text>
            <View style={styles.chartContainer}>
                {data.map((value, index) => (
                    <Bar key={index} value={value} label={labels[index]} />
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
        marginBottom: 20,
    },
    chartContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 180,
        paddingBottom: 10,
    },
    barContainer: {
        alignItems: 'center',
        flex: 1,
    },
    barWrapper: {
        height: '80%',
        width: '100%',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginBottom: 5,
    },
    bar: {
        width: 12,
        borderRadius: 6,
    },
    label: {
        fontSize: 10,
        marginBottom: 2,
    },
    value: {
        fontSize: 10,
        fontWeight: 'bold',
    }
});
