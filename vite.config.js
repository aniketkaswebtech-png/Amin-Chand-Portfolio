import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
const pages=['about','services','portfolio','apps','reviews','contact'];
export default defineConfig({plugins:[react(),{
 name:'static-page-entrypoints',
 closeBundle(){
  const root=path.resolve('dist');
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  for(const page of pages){fs.mkdirSync(path.join(root,page),{recursive:true});fs.writeFileSync(path.join(root,page,'index.html'),html.replace(/<title>[^<]*<\/title>/,`<title>${page[0].toUpperCase()+page.slice(1)} — Amin Chand</title>`));}
  fs.writeFileSync(path.join(root,'404.html'),html);
 }
}]});
