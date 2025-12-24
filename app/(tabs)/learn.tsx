import Colors from '@/constants/AppColors';
import { theme } from '@/constants/theme';
import { useUsage } from '@/context/AppUsageContext';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

const MODULES = [
    { id: '1', title: 'Intro to Python', duration: '15 min', category: 'Programming' },
    { id: '2', title: 'Web Dev Basics', duration: '20 min', category: 'Web' },
    { id: '3', title: 'Digital Detox 101', duration: '5 min', category: 'Wellbeing' },
    { id: '4', title: 'React Native Crash Course', duration: '45 min', category: 'Mobile' },
];

export default function LearnScreen() {
    const { isDistracted } = useUsage();
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {isDistracted && (
                    <View style={styles.banner}>
                        <Text style={styles.bannerText}>
                            You've been redirected here to learn instead of doomscrolling.
                        </Text>
                    </View>
                )}

                <View style={styles.header}>
                    <Image source={require('@/assets/images/logo.png')} style={styles.logo} />
                    <Text style={[styles.title, { color: colors.text }]}>Skill Acquisition</Text>
                    <Text style={[styles.subtitle, { color: colors.subtext }]}>Turn your time into skills</Text>
                </View>

                {MODULES.map(module => (
                    <TouchableOpacity
                        key={module.id}
                        style={[
                            styles.moduleCard,
                            {
                                backgroundColor: colors.card,
                                borderColor: colors.border,
                                borderWidth: 1
                            }
                        ]}
                    >
                        <View style={[styles.moduleIcon, { backgroundColor: colors.background }]}>
                            <Text style={[styles.moduleInitial, { color: colors.primary }]}>{module.category[0]}</Text>
                        </View>
                        <View style={styles.moduleInfo}>
                            <Text style={[styles.moduleTitle, { color: colors.text }]}>{module.title}</Text>
                            <Text style={[styles.moduleMeta, { color: colors.subtext }]}>{module.category} • {module.duration}</Text>
                        </View>
                        <View style={[styles.playButton, { backgroundColor: colors.primary }]}>
                            <Text style={styles.playText}>Start</Text>
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingTop: 40,
    },
    header: {
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 16,
        marginTop: 5,
    },
    banner: {
        backgroundColor: theme.colors.secondary,
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
    },
    bannerText: {
        color: '#fff',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    moduleCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderRadius: 16,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 1,
    },
    moduleIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    moduleInitial: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    moduleInfo: {
        flex: 1,
    },
    moduleTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    moduleMeta: {
        fontSize: 12,
    },
    playButton: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
    },
    playText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 12,
    },
    logo: {
        width: 50,
        height: 50,
        resizeMode: 'contain',
        marginBottom: 10,
    },
});
