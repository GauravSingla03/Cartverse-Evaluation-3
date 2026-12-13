import { createContext, useContext, useEffect, useMemo, useState } from 'react'
const AuthContext = createContext(null)
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }

export const DEMO_ACCOUNT = Object.freeze({ email: 'gauravsingla3933@gmail.com', password: '123456789', name: 'Gaurav Singla' })

export function AuthProvider({children}) {
 const [user,setUser] = useState(()=>read('cartverse_current_user',null))
 const [users,setUsers] = useState(()=>read('cartverse_users',[]))
 useEffect(()=>{ try { localStorage.setItem('cartverse_current_user',JSON.stringify(user)); localStorage.setItem('cartverse_users',JSON.stringify(users)) } catch {} },[user,users])
 const signup = ({name,email,password}) => {
  if(email.trim().toLowerCase()===DEMO_ACCOUNT.email.toLowerCase() || users.some(u=>u.email.toLowerCase()===email.trim().toLowerCase())) return {ok:false,message:'An account with this email already exists.'}
  const newUser={id:Date.now(),name:name.trim(),email:email.trim().toLowerCase(),password}
  setUsers(prev=>[...prev,newUser]); setUser({id:newUser.id,name,email})
  return {ok:true}
 }
 const login = ({email,password}) => {
  if(email.trim().toLowerCase()===DEMO_ACCOUNT.email.toLowerCase() && password===DEMO_ACCOUNT.password){
   setUser({id:'cartverse-fixed-demo',name:DEMO_ACCOUNT.name,email:DEMO_ACCOUNT.email,isDemo:true});
   return {ok:true,demo:true}
  }
  const found=users.find(u=>u.email.toLowerCase()===email.trim().toLowerCase() && u.password===password)
  if(!found) return {ok:false,message:'Email or password is incorrect. Create an account first if needed.'}
  setUser({id:found.id,name:found.name,email:found.email}); return {ok:true}
 }
 const logout = () => setUser(null)
 const value=useMemo(()=>({user,signup,login,logout}),[user,users])
 return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
export const useAuth=()=>useContext(AuthContext)
