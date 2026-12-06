const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
export async function apiRequest(path, options = {}) {
 const token=localStorage.getItem("access_token"); const isFormData=options.body instanceof FormData;
 const headers={Accept:"application/json",...(isFormData?{}:{"Content-Type":"application/json"}),...options.headers};
 if(token) headers.Authorization=`Bearer ${token}`;
 let response;
 try {response=await fetch(`${API_URL}${path}`,{...options,headers});}
 catch {throw new Error("Tidak dapat terhubung ke server. Pastikan Laravel berjalan.");}
 const data=await response.json().catch(()=>null);
 if(!response.ok){
  if(response.status===401&&token){localStorage.removeItem("access_token");localStorage.removeItem("user");window.dispatchEvent(new Event("auth:expired"));}
  const msg=data?.errors?Object.values(data.errors).flat().join(" "):data?.message||`Request gagal (${response.status})`;
  const e=new Error(msg);e.status=response.status;e.errors=data?.errors||null;throw e;
 }
 return data;
}