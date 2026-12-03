import React, { createContext, useContext, useEffect, useState } from 'react';
const RouterContext = createContext(null);
export const normalizePath = path => path.replace(/\/+$/, '') || '/';
export function Router({children}) {
  const [path,setPath] = useState(()=>normalizePath(location.pathname));
  useEffect(()=>{const change=()=>{setPath(normalizePath(location.pathname));window.scrollTo(0,0)};window.addEventListener('popstate',change);return()=>window.removeEventListener('popstate',change)},[]);
  function navigate(to){if(to===path){window.scrollTo({top:0,behavior:'smooth'});return}history.pushState({},'',to);setPath(normalizePath(to));window.scrollTo({top:0,behavior:'instant'})}
  return <RouterContext.Provider value={{path,navigate}}>{children}</RouterContext.Provider>
}
export const useRouter = ()=>useContext(RouterContext);
export function Link({to,children,onClick,...props}){const {navigate}=useRouter();return <a href={to} {...props} onClick={e=>{onClick?.(e);if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();navigate(to)}}>{children}</a>}
