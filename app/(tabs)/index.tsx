import AppSelector from '@/components/AppSelector';
import GoalSettingCard from '@/components/GoalSettingCard';
import UsageCard from '@/components/UsageCard';
import Colors from '@/constants/AppColors';
import { theme } from '@/constants/theme';
import { useUsage } from '@/context/AppUsageContext';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

export default function TabOneScreen() {
  const { usageStats, currentTotal, dailyGoal, setDailyGoal, focusMode, toggleFocusMode, isDistracted, simulateUsageIncrease, isMonitoring, startMonitoring, stopMonitoring } = useUsage();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  useEffect(() => {
    if (isDistracted) {
      Alert.alert(
        "Limit Exceeded!",
        "You have exceeded your daily limit. Redirecting to productive tasks.",
        [{ text: "OK", onPress: () => router.replace('/(tabs)/learn') }]
      );
    }
  }, [isDistracted]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
          <View>
            <Text style={[styles.title, { color: colors.text }]}>Forge</Text>
            <Text style={[styles.subtitle, { color: colors.subtext }]}>Track and improve your habits</Text>
          </View>
        </View>

        <View style={[styles.summaryCard, { backgroundColor: isDistracted ? '#ff6b6b' : colors.primary }]}>
          <Text style={styles.summaryTitle}>Daily Social Usage</Text>
          <Text style={styles.summaryTime}>{currentTotal} / {dailyGoal} min</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${Math.min((currentTotal / dailyGoal) * 100, 100)}%` }]} />
          </View>
          <Text style={styles.summaryStatus}>
            {isDistracted ? "Limit Exceeded!" : "You are doing great!"}
          </Text>
        </View>

        <AppSelector />
        <GoalSettingCard dailyGoal={dailyGoal} setDailyGoal={setDailyGoal} />
        <TouchableOpacity
          style={[styles.focusButton, focusMode && styles.focusButtonActive, { backgroundColor: colors.card, borderColor: colors.primary }]}
          onPress={toggleFocusMode}
        >
          <Text style={[styles.focusButtonText, { color: colors.primary }]}>
            {focusMode ? "Deactivate Focus Mode" : "Activate Focus Mode"}
          </Text>
        </TouchableOpacity>

        {/* Debug Tool to simulate usage */}
        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }]}
          onPress={isMonitoring ? stopMonitoring : startMonitoring}
        >
          <Text style={[styles.controlText, { color: colors.text }]}>
            {isMonitoring ? "STOP Simulation" : "START Simulation (Realtime)"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.debugButton}
          onPress={() => simulateUsageIncrease('1', 10)} // Add 10 mins to Instagram
        >
          <Text style={styles.debugText}>[Debug] +10m Social Usage</Text>
        </TouchableOpacity>

        {/* Goal Settings Section */}


        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>App Usage</Text>
          <Text style={{ color: colors.subtext }}>Total: {currentTotal}m</Text>
        </View>
        {usageStats.map((app, index) => (
          <UsageCard
            key={`${app.id}-${app.usageTime}`} // Force re-render when usageTime changes
            name={app.name}
            usageTime={app.usageTime}
            iconName={app.iconName}
            category={app.category}
          />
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
    paddingTop: 20,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  summaryCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  summaryTitle: {
    color: '#fff',
    fontSize: 16,
    opacity: 0.9,
  },
  summaryTime: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  summaryStatus: {
    color: '#fff',
    fontSize: 14,
    marginTop: 10,
    opacity: 0.9,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fff',
  },
  focusButton: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.primary,
    marginBottom: 10,
  },
  focusButtonActive: {
    backgroundColor: theme.colors.secondary,
    borderColor: theme.colors.secondary,
  },
  focusButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  debugButton: {
    padding: 10,
    alignItems: 'center',
    marginBottom: 5,
  },
  controlButton: {
    backgroundColor: '#333',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  controlText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  debugText: {
    color: '#999',
    fontSize: 12,
  },
  logo: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },

});
