import React from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter, Navigate, Route, Routes} from 'react-router-dom';
import {AppProvider, Login, Workspace, Marketing, MarketingPage} from './product';
import './style.css';
function App(){return <AppProvider><HashRouter><Routes>
  <Route path="/" element={<Marketing/>}/>
  <Route path="/login" element={<Login/>}/>
  <Route path="/public/login" element={<Navigate to="/login" replace/>}/>
  <Route path="/live" element={<Navigate to="/workspace" replace/>}/>
  <Route path="/workspace/:module?" element={<Workspace/>}/>
  <Route path="/public/:page" element={<MarketingPage/>}/>
  <Route path="/features/:slug" element={<MarketingPage/>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
</Routes></HashRouter></AppProvider>}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
// The PWA shell never caches authenticated API responses or private files.
if(import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});
