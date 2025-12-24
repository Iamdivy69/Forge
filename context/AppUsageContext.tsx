import React, { createContext, useContext, useEffect, useState } from 'react';

type UsageStat = {
    id: string;
    name: string;
    usageTime: number; // in minutes
    iconName: string;
    category: string;
    isBlocked: boolean;
};

type UsageContextType = {
    usageStats: UsageStat[];
    currentTotal: number;
    dailyGoal: number;
    setDailyGoal: (minutes: number) => void;
    toggleAppBlock: (id: string) => void;
    focusMode: boolean;
    toggleFocusMode: () => void;
    isDistracted: boolean;
    simulateUsageIncrease: (appId: string, amount: number) => void;
    isMonitoring: boolean;
    startMonitoring: () => void;
    stopMonitoring: () => void;
};

const UsageContext = createContext<UsageContextType | undefined>(undefined);

export const UsageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [usageStats, setUsageStats] = useState<UsageStat[]>([
        { id: '1', name: 'Instagram', usageTime: 45, iconName: 'instagram', category: 'Social', isBlocked: true },
        { id: '2', name: 'YouTube', usageTime: 30, iconName: 'youtube', category: 'Entertainment', isBlocked: true },
        { id: '3', name: 'WhatsApp', usageTime: 25, iconName: 'whatsapp', category: 'Social', isBlocked: false },
        { id: '4', name: 'Chrome', usageTime: 15, iconName: 'chrome', category: 'Productivity', isBlocked: false },
        { id: '5', name: 'Snapchat', usageTime: 20, iconName: 'snapchat', category: 'Social', isBlocked: true },
        { id: '6', name: 'Telegram', usageTime: 10, iconName: 'telegram', category: 'Social', isBlocked: false },
        { id: '7', name: 'Reddit', usageTime: 35, iconName: 'reddit', category: 'Entertainment', isBlocked: true },
    ]);

    const [dailyGoal, setDailyGoal] = useState(120); // 2 hours
    const [currentTotal, setCurrentTotal] = useState(0);
    const [focusMode, setFocusMode] = useState(false);
    const [isDistracted, setIsDistracted] = useState(false);
    const [isMonitoring, setIsMonitoring] = useState(false);

    // Calculate total usage whenever individual stats change
    useEffect(() => {
        const total = usageStats
            .filter(app => app.isBlocked)
            .reduce((acc, curr) => acc + curr.usageTime, 0);
        setCurrentTotal(total);
    }, [usageStats]);

    // Check if limit is exceeded
    useEffect(() => {
        if (currentTotal > dailyGoal) {
            setIsDistracted(true);
        } else {
            setIsDistracted(false);
        }
    }, [currentTotal, dailyGoal]);

    // Simulation Mode: Auto-increment usage every second when monitoring is on
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isMonitoring) {
            interval = setInterval(() => {
                simulateUsageIncrease('1', 1); // Add 1 minute to Instagram every second for demo
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isMonitoring]);

    const toggleFocusMode = () => {
        setFocusMode(!focusMode);
    };

    const toggleAppBlock = (id: string) => {
        setUsageStats(prev => prev.map(app =>
            app.id === id ? { ...app, isBlocked: !app.isBlocked } : app
        ));
    };

    const simulateUsageIncrease = (appId: string, amount: number) => {
        setUsageStats(prev => prev.map(app =>
            app.id === appId ? { ...app, usageTime: app.usageTime + amount } : app
        ));
    };

    const startMonitoring = () => setIsMonitoring(true);
    const stopMonitoring = () => {
        setIsMonitoring(false);
        setIsDistracted(false); // Reset distraction state when manually stopping
    };

    return (
        <UsageContext.Provider value={{
            usageStats,
            currentTotal,
            dailyGoal,
            setDailyGoal,
            toggleAppBlock,
            focusMode,
            toggleFocusMode,
            isDistracted,
            simulateUsageIncrease,
            isMonitoring,
            startMonitoring,
            stopMonitoring
        }}>
            {children}
        </UsageContext.Provider>
    );
};

export const useUsage = () => {
    const context = useContext(UsageContext);
    if (context === undefined) {
        throw new Error('useUsage must be used within a UsageProvider');
    }
    return context;
};
