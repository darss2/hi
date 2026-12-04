import React, { createContext, useState } from 'react';

// Global state container
export const AppContext = createContext();

export function AppProvider({ children }) {
  const [profile, setProfile] = useState({ name: 'Juan Dela Cruz', bio: 'React Native student' });
  const [saving, setSaving] = useState(false);

  // Updates the shared profile and shows a "Saving..." state for 1 second
  const updateProfile = (newProfile) => {
    setSaving(true);
    setTimeout(() => {
      setProfile(newProfile);
      setSaving(false);
    }, 1000);
  };

  return (
    <AppContext.Provider value={{ profile, saving, updateProfile }}>
      {children}
    </AppContext.Provider>
  );
}
