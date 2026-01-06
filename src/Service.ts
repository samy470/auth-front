import axios from "axios"

export const getRealmSecret = (id: number) => {
  return  axios.get(`http://localhost:2000/secrets/${id}`)
}

export const isExpired = (token: string) => {
  if (!token) return true;
  
  const parts = token.split('.');
  if (parts.length !== 3) return true;
  
  const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
  const payload = JSON.parse(atob(base64));

  console.log(payload.exp * 1000 > Date.now());
  
  return payload.exp * 1000 > Date.now();

};
