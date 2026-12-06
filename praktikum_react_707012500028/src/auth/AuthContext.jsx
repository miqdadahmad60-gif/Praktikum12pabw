import {createContext,useContext,useEffect,useState} from "react";
import {apiRequest} from "../api/client";
const C=createContext(null);
export function AuthProvider({children}){
 const [token,setToken]=useState(()=>localStorage.getItem("access_token"));
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem("user"))}catch{return null}});
 const clear=()=>{localStorage.removeItem("access_token");localStorage.removeItem("user");setToken(null);setUser(null)};
 useEffect(()=>{if(!token)return;apiRequest("/auth/me").then(u=>{localStorage.setItem("user",JSON.stringify(u));setUser(u)}).catch(e=>{if(e.status===401)clear()})},[token]);
 useEffect(()=>{window.addEventListener("auth:expired",clear);return()=>window.removeEventListener("auth:expired",clear)},[]);
 const login=(t,u)=>{localStorage.setItem("access_token",t);localStorage.setItem("user",JSON.stringify(u));setToken(t);setUser(u)};
 const logout=async()=>{try{await apiRequest("/auth/logout",{method:"POST"})}finally{clear()}};
 return <C.Provider value={{token,user,login,logout}}>{children}</C.Provider>;
}
export const useAuth=()=>useContext(C);