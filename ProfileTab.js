import React, { useContext, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

export default function ProfileTab() {
  const { profile, saving, updateProfile } = useContext(AppContext);
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Profile</Text>

      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Name" />
      <TextInput style={styles.input} value={bio} onChangeText={setBio} placeholder="Bio" />

      <Button
        title="Save"
        disabled={saving}
        onPress={() => updateProfile({ name, bio })}
      />

      {saving && <Text style={styles.saving}>Saving...</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#999', borderRadius: 6, padding: 10, marginBottom: 12 },
  saving: { marginTop: 12, textAlign: 'center', color: 'gray' },
});
