import React,{useState,useEffect,useCallback} from 'react';
import {createRoot} from 'react-dom/client';
import {Router,useRouter} from './router';
import {navItems} from './data';
import {Header,Footer,ProjectModal} from './components';
import {Home,About,Services,Portfolio,Reviews,Contact,NotFound} from './pages';
import './styles.css';
import {useSiteMotion} from './motion';
function App(){const {path}=useRouter();useSiteMotion(path);const [selected,setSelected]=useState(null);const close=useCallback(()=>setSelected(null),[]);useEffect(()=>{setSelected(null);document.title=`${path==='/'?'Shopify Expert & Creative Developer':navItems.find(n=>n[1]===path)?.[0]||'Page not found'} — Amin Chand`},[path]);let page;switch(path){case'/':page=<Home onSelect={setSelected}/>;break;case'/about':page=<About/>;break;case'/services':page=<Services/>;break;case'/portfolio':page=<Portfolio onSelect={setSelected}/>;break;case'/reviews':page=<Reviews/>;break;case'/contact':page=<Contact/>;break;default:page=<NotFound/>}return <><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main" key={path}>{page}</main><Footer/>{selected&&<ProjectModal project={selected} onClose={close}/>}</>}
createRoot(document.getElementById('root')).render(<React.StrictMode><Router><App/></Router></React.StrictMode>);
import './section-spacing.css';

import './animations.css';
