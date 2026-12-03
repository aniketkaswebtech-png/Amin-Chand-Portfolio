import { projects } from '../src/data.js';
﻿import {chromium,expect} from '@playwright/test';
import fs from 'node:fs';
const base=process.env.PORTFOLIO_BASE_URL||'http://127.0.0.1:5173';
fs.mkdirSync('outputs/qa',{recursive:true});
const browser=await chromium.launch({...(process.env.PORTFOLIO_CHROME_PATH?{executablePath:process.env.PORTFOLIO_CHROME_PATH}:{channel:'chrome'}),headless:true,args:['--no-sandbox']});
const errors=[];const failures=[];
const context=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1});
const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
async function check(name,fn){try{await fn();console.log('PASS',name)}catch(e){failures.push(name+': '+e.message);console.log('FAIL',name,e.message)}}
async function loadImages(){await page.evaluate(async()=>{const images=[...document.images];for(const img of images)img.loading='eager';await Promise.all(images.map(img=>img.complete?Promise.resolve():new Promise(resolve=>{img.onload=resolve;img.onerror=resolve;setTimeout(resolve,8000)})))});}
for(const size of [{width:1440,height:1000},{width:768,height:1024},{width:390,height:844},{width:320,height:740}]){
 await page.setViewportSize(size);
 for(const route of ['/','/about','/services','/portfolio','/reviews','/contact'])await check(`${route} at ${size.width}px`,async()=>{
  const response=await page.goto(base+route,{waitUntil:'networkidle'});expect(response.status()).toBe(200);await loadImages();expect(await page.locator('h1').count()).toBe(1);
  const broken=await page.locator('img').evaluateAll(images=>images.filter(img=>!img.complete||img.naturalWidth===0).map(img=>img.src));expect(broken).toEqual([]);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(size.width);
  if(size.width===1440||size.width===390)await page.screenshot({path:`outputs/qa/${route==='/'?'home':route.slice(1)}-${size.width}.png`,fullPage:true});
  if(route==='/'&&size.width===1440)await page.screenshot({path:'outputs/qa/hero-desktop.png'});
 });
}
await page.setViewportSize({width:1440,height:1000});
await check('Project filter, search, empty state and modal',async()=>{await page.goto(base+'/portfolio');await expect(page.locator('.project-card')).toHaveCount(projects.length);await page.getByRole('button',{name:'Shopify',exact:false}).first().click();await expect(page.locator('.project-card')).toHaveCount(projects.filter(p=>p.category==='Shopify').length);await page.getByRole('textbox',{name:'Search projects'}).fill('südara');await expect(page.locator('.project-card')).toHaveCount(1);await page.locator('.project-card').click();await expect(page.getByRole('dialog')).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);await page.getByRole('textbox',{name:'Search projects'}).fill('nothingmatches');await expect(page.getByText('No projects found.')).toBeVisible();await page.getByRole('button',{name:'Show all projects'}).click();await expect(page.locator('.project-card')).toHaveCount(projects.length)});
await check('Marquee pause and resume',async()=>{await page.goto(base);const button=page.getByRole('button',{name:'Pause gallery'});await button.click();await expect(page.getByRole('button',{name:'Play gallery'})).toHaveAttribute('aria-pressed','true');await expect(page.locator('.image-marquee')).toHaveClass(/paused/);await page.getByRole('button',{name:'Play gallery'}).click();await expect(page.locator('.image-marquee')).not.toHaveClass(/paused/)});
await check('Contact brief preparation',async()=>{await page.goto(base+'/contact');await page.getByRole('textbox',{name:'Your name'}).fill('Test visitor');await page.getByRole('textbox',{name:'Email address'}).fill('test@example.com');await page.getByRole('textbox',{name:'A little about your idea'}).fill('I need a custom Shopify storefront with a thoughtful product experience.');await page.getByRole('button',{name:'Prepare my project brief'}).click();await expect(page.getByRole('textbox',{name:'Prepared project brief'})).toHaveValue(/Test visitor/);await expect(page.getByText('Your brief is ready.')).toBeVisible()});
await check('FAQ keyboard and theme persistence',async()=>{await page.goto(base+'/services');const q=page.getByRole('button',{name:'Do you work from Figma designs?'});await q.focus();await page.keyboard.press('Enter');await expect(q).toHaveAttribute('aria-expanded','true');await page.getByRole('button',{name:'Switch to dark theme'}).click();await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');await loadImages();await page.screenshot({path:'outputs/qa/services-dark.png',fullPage:true});await page.getByRole('button',{name:'Switch to light theme'}).click()});
await check('Mobile menu and navigation',async()=>{await page.setViewportSize({width:390,height:844});await page.goto(base);await page.getByRole('button',{name:'Open navigation'}).click();await page.getByRole('navigation').getByRole('link',{name:'Portfolio',exact:true}).click();await expect(page).toHaveURL(base+'/portfolio');await expect(page.getByRole('button',{name:'Open navigation'})).toHaveAttribute('aria-expanded','false');await page.goBack();await expect(page).toHaveURL(base+'/')});
expect(errors).toEqual([]);console.log('Browser errors:',errors);console.log('Failures:',failures);await browser.close();if(failures.length)process.exitCode=1;
