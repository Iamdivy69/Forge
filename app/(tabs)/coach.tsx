import AnalysisChart from '@/components/AnalysisChart';
import Colors from '@/constants/AppColors';
import { theme } from '@/constants/theme';
import { useUsage } from '@/context/AppUsageContext';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

export default function CoachScreen() {
  const { currentTotal, dailyGoal } = useUsage();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const [period, setPeriod] = useState<'Weekly' | 'Monthly'>('Weekly');

  // Mock Data
  const weeklyData = [45, 60, 30, 90, 120, 50, currentTotal]; // Last 7 days (last is today)
  const weeklyLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  const monthlyData = [1800, 2100, 1500, 1900]; // Last 4 weeks
  const monthlyLabels = ['W1', 'W2', 'W3', 'W4'];

  const getInsight = () => {
    if (currentTotal > dailyGoal) {
      return "I've noticed your social media usage is high today. Consider taking a walk or reading a book to reset.";
    } else if (currentTotal > dailyGoal * 0.8) {
      return "You're approaching your daily limit. Be mindful of your screen time for the rest of the day.";
    }
    return "Great job staying focused today! Your usage is well within healthy limits.";
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image source={require('@/assets/images/logo.png')} style={styles.logo} />
          <View>
            <Text style={[styles.title, { color: colors.text }]}>AI Coach</Text>
            <Text style={[styles.subtitle, { color: colors.subtext }]}>Personalized insights for you</Text>
          </View>
        </View>

        <View style={styles.chatBubble}>
          <Text style={styles.chatText}>{getInsight()}</Text>
          <Text style={styles.chatMeta}>Just now • AI Assistant</Text>
        </View>

        {/* Analytics Section */}
        <View style={styles.analyticsHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 0 }]}>Analysis</Text>
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[styles.toggleButton, period === 'Weekly' && { backgroundColor: theme.colors.primary }]}
              onPress={() => setPeriod('Weekly')}
            >
              <Text style={[styles.toggleText, period === 'Weekly' && { color: '#fff' }]}>Weekly</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleButton, period === 'Monthly' && { backgroundColor: theme.colors.primary }]}
              onPress={() => setPeriod('Monthly')}
            >
              <Text style={[styles.toggleText, period === 'Monthly' && { color: '#fff' }]}>Monthly</Text>
            </TouchableOpacity>
          </View>
        </View>

        <AnalysisChart
          data={period === 'Weekly' ? weeklyData : monthlyData}
          labels={period === 'Weekly' ? weeklyLabels : monthlyLabels}
          period={period}
        />

        <View style={styles.statRow}>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}>
            <Text style={[styles.statValue, { color: colors.text }]}>-15%</Text>
            <Text style={[styles.statLabel, { color: colors.subtext }]}>vs Last Week</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}>
            <Text style={[styles.statValue, { color: colors.text }]}>+30%</Text>
            <Text style={[styles.statLabel, { color: colors.subtext }]}>Productivity</Text>
          </View>
        </View>

        <Text style={[styles.tipTitle, { color: colors.text }]}>Daily Tip</Text>
        <View style={[styles.tipCard, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}>
          <Text style={[styles.tipText, { color: colors.text }]}>
            "The best time to plant a tree was 20 years ago. The second best time is now." - Use this focus time to learn something new!
          </Text>
        </View>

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
    paddingTop: 60,
  },
  header: {
    marginBottom: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
    marginLeft: 15,
  },
  chatBubble: {
    backgroundColor: '#e3f2fd',
    padding: 20,
    borderRadius: 20,
    borderBottomLeftRadius: 5,
    marginBottom: 30,
  },
  chatText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  chatMeta: {
    fontSize: 12,
    color: '#666',
    marginTop: 10,
    textAlign: 'right',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  analyticsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#eee',
    borderRadius: 20,
    padding: 2,
  },
  toggleButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 18,
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    width: '48%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  tipTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  tipCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 5,
    borderLeftColor: theme.colors.secondary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  tipText: {
    fontSize: 16,
    fontStyle: 'italic',
    lineHeight: 24,
    color: '#555',
  },
  logo: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
});
