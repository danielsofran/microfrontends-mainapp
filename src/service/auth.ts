import {BASE_URL} from "./api.ts";
import type {User} from "../models/user"

interface TokenPairResponse {
  access_token: string
  role: "user" | "admin"
}

export interface UserCredentialsResponse extends TokenPairResponse {
  user: User
}

function decodeToken(token: string) {
  // debugger
  // Validate token format
  const parts = token.split('.');
  if (parts.length !== 3) {
    throw new Error('Invalid token format');
  }

  // Decode base64url to base64
  const payloadBase64Url = parts[1];
  const base64 = payloadBase64Url
  .replace(/-/g, '+')
  .replace(/_/g, '/');

  // Add padding if needed
  const padding = base64.length % 4;
  const paddedBase64 = padding === 0
    ? base64
    : base64 + '='.repeat(4 - padding);

  // Decode and parse
  const decoded = atob(paddedBase64);
  const rez = JSON.parse(decoded);
  return rez
}

const handleResponse = async (response: Response) => {
  if(!response.ok) {
    try {
      const jsonRes = await response.json()
      return Promise.reject(jsonRes)
    }
    catch(e) {
      return Promise.reject(e)
    }
  }
  return response.json()
}

const extractRoleFromToken = (token: string): "user" | "admin" => {
  return decodeToken(token).role
}

export const login = async (email: string, password: string): Promise<TokenPairResponse> => {
  return await fetch(`${BASE_URL}/auth/login/password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({email, password}),
  }).then(res => handleResponse(res))
    .then(jsonRes => {
    const accessToken = jsonRes.access_token
    localStorage.setItem('accessToken', accessToken)
    const role = extractRoleFromToken(accessToken)
    localStorage.setItem('role', role)
    return { access_token: accessToken, role }
  }).catch(e => {
    console.error(e)
    return Promise.reject(e)
  })
}

export const logout = (): void => {
  localStorage.removeItem('accessToken')
  localStorage.removeItem('role')
}

export const register = async (user: User): Promise<Partial<User>> => {
  return await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(user),
  }).then(res => handleResponse(res))
    .then(jsonRes => {
      return {email: jsonRes.email, password: jsonRes.password}
    })
    .catch(e => {
      console.error(e)
      return Promise.reject(e)
    })
}

// export const profile = async (): Promise<User> => {
//   const authToken = localStorage.getItem('accessToken')
//   if(!authToken) {
//     return Promise.reject('No access token found')
//   }
//   return await fetch(`${BASE_URL}/auth/profile`, {
//     headers: {
//       'Content-Type': 'application/json',
//       Authorization: `Bearer ${authToken}`,
//     },
//   }).then(res => handleResponse(res))
//     .catch(e => {
//     console.error(e)
//     return Promise.reject(e)
//   })
// }

// export const updateProfile = async (user: User): Promise<UserCredentialsResponse> => {
//   const authToken = localStorage.getItem('accessToken')
//   if(!authToken) {
//     return Promise.reject('No access token found')
//   }
//   return await fetch(`${BASE_URL}/auth/update_profile`, {
//     method: 'PATCH',
//     headers: {
//       'Content-Type': 'application/json',
//       Authorization: `Bearer ${authToken}`,
//     },
//     body: JSON.stringify(user),
//   }).then(res => handleResponse(res))
//     .then(jsonRes => {
//     const accessToken = jsonRes.access
//     const refreshToken = jsonRes.refresh
//     localStorage.setItem('accessToken', accessToken)
//     localStorage.setItem('refreshToken', refreshToken)
//     return jsonRes
//   }).catch(e => {
//     console.error(e)
//     return Promise.reject(e)
//   })
// }



export function isTokenExpired(token?: string | null) {
  if(!token)
    return true
  const payload = decodeToken(token)
  if (!payload.exp)
    return true
  const currentTimestamp = Math.floor(Date.now() / 1000)
  return payload.exp < currentTimestamp
}