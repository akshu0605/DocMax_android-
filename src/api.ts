import axios from 'axios'
import { Capacitor } from '@capacitor/core'
// Set VITE_API_BASE_URL to the deployed origin when building the Android app.
// A same-origin default keeps the existing hosted web deployment unchanged.
const configuredApiBase = import.meta.env.VITE_API_BASE_URL?.trim()
const nativeApiUrlError = Capacitor.isNativePlatform() && !configuredApiBase
  ? 'This Android build is not connected to the DocMax server yet. Rebuild it with VITE_API_BASE_URL set to your HTTPS DocMax address ending in /api.'
  : ''
export const api = axios.create({ baseURL: configuredApiBase || '/api', timeout: 20000 })
api.interceptors.request.use(config => { if (nativeApiUrlError) throw new Error(nativeApiUrlError); const token = localStorage.getItem('docmax-token'); if (token) config.headers.Authorization = `Bearer ${token}`; return config })
export type User = { id:string; fullName:string; email:string; role:'CLIENT'|'MANAGER'; organizationId:string }
export type Team={id:string;name:string;managerId:string;manager:{id:string;fullName:string;email:string};members:{id:string;user:{id:string;fullName:string;email:string;role:'CLIENT'|'MANAGER'}}[]}
export type Invitation={id:string;email:string;expiresAt:string;createdAt:string;inviteUrl?:string}
export type Doc = { id:string; title:string; category:string; description:string; status:'PENDING'|'APPROVED'|'REJECTED'; complianceScore:number|null; aiSummary:string|null; documentSummary:string|null; assignedManagerId:string|null; assignedManager:{id:string;fullName:string;email:string}|null; managerComment:string|null; currentVersionNumber:number; createdAt:string; updatedAt:string; uploadedBy:{fullName:string}; versions:{id:string;versionNumber:number;fileName:string;fileSize:number|string;fileUrl:string;uploadedAt:string;uploadedBy:{fullName:string}}[]; auditLogs:{id:string;action:string;timestamp:string;user:{fullName:string;role:string}}[] }
export const messageOf = (e:unknown) => e instanceof Error && e.message === nativeApiUrlError && nativeApiUrlError ? nativeApiUrlError : axios.isAxiosError(e) ? e.response?.data?.error || (e.code === 'ECONNABORTED' ? 'DocMax took too long to respond. Check your connection and try again.' : !navigator.onLine ? 'You’re offline. Reconnect to the internet and try again.' : 'Could not connect to DocMax. Confirm the server address and try again.') : 'Something went wrong. Please try again.'
