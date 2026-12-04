import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

export default function HomeTab() {
  const { profile, saving } = useContext(AppContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      {saving ? (
        <Text style={styles.saving}>Saving...</Text>
      ) : (
        <>
          <Text style={styles.name}>Welcome, {profile.name}!</Text>
          <Text>{profile.bio}</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  name: { fontSize: 20, marginBottom: 6 },
  saving: { fontSize: 18, color: 'gray' },
});
