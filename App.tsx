import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './components/AuthContext';
import LoginScreen from './components/LoginScreen';
import NotesScreen from './components/NotesScreen';
import ProfileScreen from './components/ProfileScreen';
import TabBar, { Tab } from './components/TabBar';

function MainApp() {
  const { currentUser } = useAuth();
  const [currentTab, setCurrentTab] = useState<Tab>('Notes');

  if (!currentUser) {
    return <LoginScreen />;
  }

  let content;
  if (currentTab === 'Notes') content = <NotesScreen />;
  else content = <ProfileScreen />;

  return (
    <SafeAreaView style={styles.safe}>
      <TabBar current={currentTab} onChange={setCurrentTab} />
      <View style={styles.container}>{content}</View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
      <StatusBar style="auto" />
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1 },
});
