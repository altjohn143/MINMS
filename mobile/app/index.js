import React from 'react';
import { Redirect } from 'expo-router';
import { useAuth } from '../context/AuthContext';

export default function RootIndex() {
  const { user, ready } = useAuth();
  if (!ready) return null;
  return <Redirect href={user ? '/(tabs)' : '/login'} />;
}
