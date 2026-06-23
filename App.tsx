import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { useAuthStore } from './src/features/auth/presentation/stores/auth.store';
import { LoginScreen } from './src/features/auth/presentation/screens/LoginScreen';
import { RegisterScreen } from './src/features/auth/presentation/screens/RegisterScreen';
import { DashboardScreen } from './src/features/dashboard/presentation/screens/DashboardScreen';
import { TransactionsScreen } from './src/features/transactions/presentation/screens/TransactionsScreen';
import { ReportsScreen } from './src/features/reports/presentation/screens/ReportsScreen';

const queryClient = new QueryClient();
const Tab = createBottomTabNavigator();

function AuthGate() {
  const { user, bootstrap } = useAuthStore();
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  if (!user) {
    return showRegister ? (
      <RegisterScreen onNavigateLogin={() => setShowRegister(false)} />
    ) : (
      <LoginScreen onNavigateRegister={() => setShowRegister(true)} />
    );
  }

  // TODO: replace with the selected account once account management exists.
  const accountId = user.activeWorkspaceId ?? 'primary-account';

  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="Dashboard">
          {() => <DashboardScreen accountId={accountId} />}
        </Tab.Screen>
        <Tab.Screen name="Transactions">
          {() => <TransactionsScreen accountId={accountId} />}
        </Tab.Screen>
        <Tab.Screen name="Reports">
          {() => <ReportsScreen accountId={accountId} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider>
          <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          <AuthGate />
        </SafeAreaProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}

export default App;
