import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('mara.editor@malaya.demo');
  const [password, setPassword] = useState('Demo123!');
  const [submitting, setSubmitting] = useState(false);
  const signIn = async () => { try { setSubmitting(true); await login(email.trim(), password); router.replace('/'); } catch (error) { Alert.alert('Unable to sign in', error.response?.data?.message || 'Check that the MINMS API is running and your credentials are correct.'); } finally { setSubmitting(false); } };
  return <View style={s.page}><Text style={s.logo}>Malaya</Text><Text style={s.sub}>Integrated Newsroom</Text><TextInput style={s.input} autoCapitalize="none" autoCorrect={false} value={email} onChangeText={setEmail} placeholder="Authorized email"/><TextInput style={s.input} value={password} onChangeText={setPassword} secureTextEntry placeholder="Password"/><Pressable disabled={submitting} style={[s.button,submitting&&s.disabled]} onPress={signIn}><Text style={s.buttonText}>{submitting?'Signing in…':'Sign in'}</Text></Pressable><Text style={s.note}>Demo credentials are prefilled.</Text></View>;
}
const s=StyleSheet.create({page:{flex:1,justifyContent:'center',padding:28,backgroundColor:'#142D4E'},logo:{fontSize:38,fontWeight:'800',color:'#fff'},sub:{color:'#D4A853',marginBottom:38,fontSize:16},input:{backgroundColor:'#fff',padding:14,borderRadius:8,marginBottom:12},button:{backgroundColor:'#D4A853',padding:15,borderRadius:8,alignItems:'center'},disabled:{opacity:.65},buttonText:{fontWeight:'700',color:'#142D4E'},note:{color:'#b8c7d9',marginTop:16,textAlign:'center'}});
