import axios from 'axios';import * as SecureStore from 'expo-secure-store';
// Set EXPO_PUBLIC_API_URL in mobile/.env. Android emulator only: http://10.0.2.2:4000/api.
const api=axios.create({baseURL:process.env.EXPO_PUBLIC_API_URL||'http://192.168.20.115:4000/api',timeout:12000});api.interceptors.request.use(async c=>{const t=await SecureStore.getItemAsync('minms_token');if(t)c.headers.Authorization=`Bearer ${t}`;return c});export default api;
