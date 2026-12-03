"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import type { MouseEvent } from "react";
import { Download, Copy, Upload, Play, RotateCcw, CheckCircle2, AlertCircle } from "lucide-react";
import { PdfEditor } from "@/components/pdf-editor";

type Props = { slug: string };
type Field = { key: string; label: string; placeholder?: string; type?: "text" | "number" | "date" | "select"; value?: string; options?: string[] };

const fieldSets: Record<string, Field[]> = {
  "word-counter": [], "case-converter": [{key:"mode",label:"Conversion",type:"select",value:"UPPERCASE",options:["UPPERCASE","lowercase","Title Case","Sentence case","aLtErNaTiNg cAsE"]}],
  "text-diff": [{key:"second",label:"Second text",placeholder:"Paste the second version here"}],
  "remove-duplicate-lines": [{key:"trim",label:"Trim whitespace",type:"select",value:"yes",options:["yes","no"]}],
  "text-sorter": [{key:"mode",label:"Sort order",type:"select",value:"A to Z",options:["A to Z","Z to A","Reverse original order"]}],
  "lorem-ipsum": [{key:"count",label:"Paragraphs",type:"number",value:"3"}],
  "json-formatter": [], "json-minifier": [],
  "base64-encoder-decoder": [{key:"mode",label:"Action",type:"select",value:"Encode",options:["Encode","Decode"]}],
  "url-encoder-decoder": [{key:"mode",label:"Action",type:"select",value:"Encode",options:["Encode","Decode"]}],
  "uuid-generator": [{key:"count",label:"How many UUIDs?",type:"number",value:"5"}],
  "html-entity-encoder": [{key:"mode",label:"Action",type:"select",value:"Encode",options:["Encode","Decode"]}],
  "standard-calculator": [{key:"expression",label:"Expression",value:"0",placeholder:"(25 + 15) * 2 / 4"}],
  "percentage-calculator": [{key:"number",label:"Number",type:"number",value:"200"},{key:"percent",label:"Percentage",type:"number",value:"15"},{key:"mode",label:"Calculation",type:"select",value:"Find percentage",options:["Find percentage","Add percentage","Subtract percentage"]}],
  "age-calculator": [{key:"date",label:"Date of birth",type:"date"}],
  "date-calculator": [{key:"date",label:"Start date",type:"date"},{key:"date2",label:"End date",type:"date"},{key:"days",label:"Days to add (optional)",type:"number",value:"0"}],
  "unit-converter": [{key:"value",label:"Value",type:"number",value:"1"},{key:"mode",label:"Conversion",type:"select",value:"km to miles",options:["km to miles","miles to km","kg to lb","lb to kg","cm to inches","inches to cm","Celsius to Fahrenheit","Fahrenheit to Celsius","litres to gallons","gallons to litres"]}],
  "time-converter": [{key:"date",label:"Date and time",type:"text",value:""},{key:"zone",label:"Target time zone",type:"select",value:"Asia/Karachi",options:["Asia/Karachi","UTC","Europe/London","Europe/Paris","America/New_York","America/Los_Angeles","Asia/Dubai","Asia/Tokyo","Asia/Kolkata","Australia/Sydney"]}],
  "password-generator": [{key:"length",label:"Length (8–128)",type:"number",value:"20"},{key:"mode",label:"Character set",type:"select",value:"All characters",options:["All characters","Letters and numbers","Numbers only","Letters only"]}],
  "password-strength-checker": [], "sha-hash-generator": [{key:"mode",label:"Hash algorithm",type:"select",value:"SHA-256",options:["SHA-256","SHA-384","SHA-512"]}],
  "text-hash-generator": [{key:"mode",label:"Hash algorithm",type:"select",value:"SHA-256",options:["SHA-256","SHA-384","SHA-512"]}],
  "random-number-generator": [{key:"min",label:"Minimum",type:"number",value:"1"},{key:"max",label:"Maximum",type:"number",value:"100"},{key:"count",label:"How many?",type:"number",value:"1"}],
  "secure-token-generator": [{key:"length",label:"Token length (16–128 bytes)",type:"number",value:"32"}],
  "qr-code-generator": [{key:"size",label:"Image size",type:"number",value:"300"}],
  "qr-wifi-generator": [{key:"ssid",label:"Wi-Fi network name (SSID)",placeholder:"Network name"},{key:"password",label:"Wi-Fi password",placeholder:"Password"},{key:"mode",label:"Security",type:"select",value:"WPA",options:["WPA","WEP","nopass"]}],
  "url-parser": [], "meta-tag-generator": [{key:"title",label:"Page title",placeholder:"My website"},{key:"description",label:"Description",placeholder:"A short description"},{key:"url",label:"Canonical URL",placeholder:"https://example.com"},{key:"image",label:"Social image URL",placeholder:"https://example.com/cover.png"}],
  "robots-txt-generator": [{key:"sitemap",label:"Sitemap URL (optional)",placeholder:"https://example.com/sitemap.xml"},{key:"disallow",label:"Disallowed paths (one per line)",placeholder:"/admin/\n/private/"}],
  "sitemap-generator": [{key:"urls",label:"Page URLs (one per line)",placeholder:"https://example.com/\nhttps://example.com/about"}],
  "stopwatch": [], "countdown-timer": [{key:"seconds",label:"Countdown seconds",type:"number",value:"60"}],
  "pomodoro-timer": [{key:"work",label:"Focus minutes",type:"number",value:"25"},{key:"break",label:"Break minutes",type:"number",value:"5"}],
  "notes-pad": [], "markdown-previewer": [],
  "image-compressor": [{key:"quality",label:"Quality (0.1–1)",type:"number",value:"0.75"}],
  "image-resizer": [{key:"width",label:"Width (px)",type:"number",value:"800"},{key:"height",label:"Height (px)",type:"number",value:"600"}],
  "image-cropper": [{key:"x",label:"Left (px)",type:"number",value:"0"},{key:"y",label:"Top (px)",type:"number",value:"0"},{key:"width",label:"Crop width (px)",type:"number",value:"300"},{key:"height",label:"Crop height (px)",type:"number",value:"300"}],
  "image-converter": [{key:"mode",label:"Output format",type:"select",value:"image/png",options:["image/png","image/jpeg","image/webp"]}],
  "image-to-base64": [], "color-picker": [],
  "merge-pdf": [], "split-pdf": [{key:"pages",label:"Pages to extract (e.g. 1,3-5)",placeholder:"1,3-5"}],
  "compress-pdf": [], "rotate-pdf": [{key:"degrees",label:"Rotation",type:"select",value:"90",options:["90","180","270"]}],
  "images-to-pdf": [], "pdf-page-counter": []
};

const descriptions: Record<string,string> = {
  "merge-pdf":"Select two or more PDF files to combine them in order.", "split-pdf":"Upload a PDF and enter the page numbers or ranges to extract.", "compress-pdf":"Re-saves the PDF structure. This does not guarantee a smaller file; scanned images may need image optimization.", "rotate-pdf":"Rotate every page in the uploaded PDF.", "images-to-pdf":"Select one or more images to place them on separate PDF pages.", "pdf-page-counter":"Upload a PDF to count its pages.", "qr-code-reader":"Upload an image containing a QR code to decode it.", "color-picker":"Upload an image, then click it to inspect a pixel colour.", "image-cropper":"Upload an image and set crop coordinates in pixels.", "image-compressor":"Upload an image and choose output quality.", "image-resizer":"Upload an image and set output dimensions.", "image-converter":"Convert an uploaded image to PNG, JPEG or WebP."
};

export function ToolWorkbench({ slug }: Props) {
  const [text, setText] = useState("");
  const [fields, setFields] = useState<Record<string,string>>({});
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [timer, setTimer] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const [pomodoroBreak, setPomodoroBreak] = useState(false);
  const [note, setNote] = useState("");
  const [qrImage, setQrImage] = useState("");
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldList = useMemo(() => fieldSets[slug] ?? [], [slug]);
  const get = useCallback((key:string, fallback="") => fields[key] ?? fallback, [fields]);
  const set = (key:string,value:string) => setFields(prev => ({...prev,[key]:value}));
  const isImage = ["image-compressor","image-resizer","image-cropper","image-converter","image-to-base64","color-picker"].includes(slug);
  const isPdf = ["merge-pdf","split-pdf","compress-pdf","rotate-pdf","images-to-pdf","pdf-page-counter"].includes(slug);
  const isQrReader = slug === "qr-code-reader";
  const needsFiles = isImage || isPdf || isQrReader;

  useEffect(() => { if (slug === "notes-pad") setNote(localStorage.getItem("dailytools-notes") || ""); }, [slug]);
  useEffect(() => { if (slug === "notes-pad") localStorage.setItem("dailytools-notes", note); }, [note, slug]);
  useEffect(() => { if (!running) return; const id = window.setInterval(() => setTimer(t => Math.max(0,t+(slug === "stopwatch" ? 1 : -1))),1000); return () => window.clearInterval(id); }, [running,slug]);
  useEffect(() => { if (slug === "countdown-timer" && timer === 0 && running) setRunning(false); if (slug === "pomodoro-timer" && timer === 0 && running) { setRunning(false); setPomodoroBreak(v => !v); setTimer(Number(get(pomodoroBreak ? "work" : "break", pomodoroBreak ? "25" : "5")) * 60); } }, [timer,slug,running,pomodoroBreak,get]);
  useEffect(() => () => { if (imageUrl) URL.revokeObjectURL(imageUrl); }, [imageUrl]);

  const download = (content:string, filename:string, type="text/plain") => { const url=URL.createObjectURL(new Blob([content],{type})); const a=document.createElement("a"); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url); };
  const downloadBlob = (blob:Blob,filename:string) => { const url=URL.createObjectURL(blob); const a=document.createElement("a"); a.href=url; a.download=filename; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000); };
  const copy = async (value=output) => { try { await navigator.clipboard.writeText(value); setError(""); } catch { setError("Clipboard access was blocked. Select and copy the result manually."); } };
  const parsePages = (spec:string,total:number) => { const pages:number[]=[]; for(const part of spec.split(",").map(x=>x.trim()).filter(Boolean)){ if(part.includes("-")){const [a,b]=part.split("-").map(Number); if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<a||b>total) throw new Error("Invalid page range: "+part); for(let n=a;n<=b;n++) pages.push(n-1);} else {const n=Number(part); if(!Number.isInteger(n)||n<1||n>total) throw new Error("Invalid page number: "+part); pages.push(n-1);} } return [...new Set(pages)]; };

  const process = async () => {
    setBusy(true); setError(""); setOutput("");
    try {
      let result="";
      switch(slug) {
        case "word-counter": { const words=text.trim()?text.trim().split(/\s+/u).length:0; const chars=text.length; const sentences=(text.match(/[.!?]+(?=\s|$)/g)||[]).length; const paragraphs=text.trim()?text.trim().split(/\n\s*\n/).length:0; result=`Words: ${words}\nCharacters: ${chars}\nCharacters (no spaces): ${text.replace(/\s/g,"").length}\nSentences: ${sentences}\nParagraphs: ${paragraphs}\nReading time: ${Math.ceil(words/200)} min`; break; }
        case "case-converter": {const mode=get("mode","UPPERCASE"); result=mode==="UPPERCASE"?text.toUpperCase():mode==="lowercase"?text.toLowerCase():mode==="Title Case"?text.toLowerCase().replace(/\b\p{L}/gu,c=>c.toUpperCase()):mode==="Sentence case"?text.toLowerCase().replace(/(^\s*\p{L}|[.!?]\s+\p{L})/gu,c=>c.toUpperCase()):[...text].map((c,i)=>i%2?c.toLowerCase():c.toUpperCase()).join(""); break;}
        case "text-diff": {const a=text.split("\n"),b=get("second").split("\n"); result=[...a.filter(x=>!b.includes(x)).map(x=>"- "+x),...b.filter(x=>!a.includes(x)).map(x=>"+ "+x)].join("\n")||"No line differences found."; break;}
        case "remove-duplicate-lines": {const lines=text.split(/\r?\n/); const seen=new Set<string>(); result=lines.filter(line=>{const key=get("trim","yes")==="yes"?line.trim():line; if(seen.has(key))return false; seen.add(key); return true;}).join("\n"); break;}
        case "text-sorter": {const lines=text.split(/\r?\n/); const mode=get("mode","A to Z"); result=(mode==="Reverse original order"?lines.reverse():lines.sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:"base"})*(mode==="Z to A"?-1:1))).join("\n"); break;}
        case "lorem-ipsum": {const p="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."; result=Array.from({length:Math.max(1,Math.min(30,Number(get("count","3"))||3))},()=>p).join("\n\n"); break;}
        case "json-formatter": result=JSON.stringify(JSON.parse(text),null,2); break;
        case "json-minifier": result=JSON.stringify(JSON.parse(text)); break;
        case "base64-encoder-decoder": result=get("mode")==="Decode"?decodeURIComponent(escape(atob(text.trim()))):btoa(unescape(encodeURIComponent(text))); break;
        case "url-encoder-decoder": result=get("mode")==="Decode"?decodeURIComponent(text):encodeURIComponent(text); break;
        case "uuid-generator": result=Array.from({length:Math.max(1,Math.min(100,Number(get("count","5"))||5))},()=>crypto.randomUUID()).join("\n"); break;
        case "html-entity-encoder": result=get("mode")==="Decode"?new DOMParser().parseFromString(text,"text/html").documentElement.textContent||"":text.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"} as Record<string,string>)[c]); break;
        case "standard-calculator": {const expr=get("expression",text||"0").trim(); if(!/^[0-9+*/().%\-\s]+$/.test(expr))throw new Error("Only numbers and + − × ÷ % parentheses are allowed."); const val=calculateExpression(expr); if(!Number.isFinite(val))throw new Error("Expression is not a valid finite number."); result=String(val); break;}
        case "percentage-calculator": {const n=Number(get("number")),p=Number(get("percent")); if(!Number.isFinite(n)||!Number.isFinite(p))throw new Error("Enter valid numbers."); result=get("mode")==="Add percentage"?String(n+n*p/100):get("mode")==="Subtract percentage"?String(n-n*p/100):String(n*p/100); break;}
        case "age-calculator": {const d=new Date(get("date")); if(!get("date")||Number.isNaN(d.getTime()))throw new Error("Choose a valid birth date."); const now=new Date(); if(d>now)throw new Error("Birth date cannot be in the future."); let y=now.getFullYear()-d.getFullYear(),m=now.getMonth()-d.getMonth(),day=now.getDate()-d.getDate(); if(day<0){m--;day+=new Date(now.getFullYear(),now.getMonth(),0).getDate();} if(m<0){y--;m+=12;} result=`${y} years, ${m} months, ${day} days`; break;}
        case "date-calculator": {const d=new Date(get("date")),e=new Date(get("date2")); if(!get("date"))throw new Error("Choose a start date."); if(get("date2")){result=`Difference: ${Math.round((e.getTime()-d.getTime())/86400000)} days\n`; } const add=Number(get("days","0")); const moved=new Date(d); moved.setDate(moved.getDate()+add); result+=`Date after ${add} days: ${moved.toDateString()}`; break;}
        case "unit-converter": {const v=Number(get("value","1")); const m=get("mode"); const fn:Record<string,(n:number)=>number>={"km to miles":n=>n*.621371,"miles to km":n=>n/ .621371,"kg to lb":n=>n*2.20462,"lb to kg":n=>n/2.20462,"cm to inches":n=>n/2.54,"inches to cm":n=>n*2.54,"Celsius to Fahrenheit":n=>n*9/5+32,"Fahrenheit to Celsius":n=>(n-32)*5/9,"litres to gallons":n=>n*.264172,"gallons to litres":n=>n/.264172}; result=String(fn[m](v)); break;}
        case "time-converter": {const d=get("date")?new Date(get("date")):new Date(); if(Number.isNaN(d.getTime()))throw new Error("Enter a valid date/time."); result=new Intl.DateTimeFormat(undefined,{dateStyle:"full",timeStyle:"long",timeZone:get("zone","Asia/Karachi")}).format(d); break;}
        case "password-generator": {const n=Math.max(8,Math.min(128,Number(get("length","20"))||20)); const mode=get("mode"); const chars=mode==="Numbers only"?"0123456789":mode==="Letters only"?"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ":mode==="Letters and numbers"?"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789":"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[]{}?"; const bytes=crypto.getRandomValues(new Uint8Array(n)); result=Array.from(bytes,b=>chars[b%chars.length]).join(""); break;}
        case "password-strength-checker": {const s=text; const score=[s.length>=12,s.length>=16,/[a-z]/.test(s)&&/[A-Z]/.test(s),/\d/.test(s),/[^A-Za-z0-9]/.test(s)].filter(Boolean).length; result=`Estimated strength: ${["Very weak","Weak","Fair","Good","Strong","Very strong"][score]} (${score}/5)\nLength: ${s.length} characters\n${s.length<12?"Suggestion: use a longer passphrase.":"Length check: good."}\n${!/[A-Z]/.test(s)||!/[a-z]/.test(s)?"Suggestion: mix upper- and lowercase letters.":"Letter variety: good."}\n${!/[0-9]/.test(s)?"Suggestion: consider including digits.":"Digits: included."}\n${!/[^A-Za-z0-9]/.test(s)?"Suggestion: consider a symbol.":"Symbols: included."}\n\nThis is a local estimate, not a security audit.`; break;}
        case "sha-hash-generator": case "text-hash-generator": {const bytes=new TextEncoder().encode(text); const hash=await crypto.subtle.digest(get("mode","SHA-256"),bytes); result=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join(""); break;}
        case "random-number-generator": {const min=Number(get("min","1")),max=Number(get("max","100")),count=Math.max(1,Math.min(500,Number(get("count","1"))||1)); if(!Number.isSafeInteger(min)||!Number.isSafeInteger(max)||max<min)throw new Error("Enter a valid integer range."); const range=max-min+1; if(range>4294967295)throw new Error("Range is too large."); const arr=new Uint32Array(count); crypto.getRandomValues(arr); result=Array.from(arr,x=>String(min+x%range)).join("\n"); break;}
        case "secure-token-generator": {const n=Math.max(16,Math.min(128,Number(get("length","32"))||32)); const b=crypto.getRandomValues(new Uint8Array(n)); result=Array.from(b,x=>x.toString(16).padStart(2,"0")).join(""); break;}
        case "qr-code-generator": case "qr-wifi-generator": {const QRCode=(await import("qrcode")).default; let data=text; if(slug==="qr-wifi-generator"){const ssid=get("ssid").replace(/[\\;,:"]/g,"\\$&"); const pass=get("password").replace(/[\\;,:"]/g,"\\$&"); data=`WIFI:T:${get("mode","WPA")};S:${ssid};P:${pass};;`;} if(!data)throw new Error("Enter text or a URL to encode."); const dataUrl=await QRCode.toDataURL(data,{width:Math.max(128,Math.min(1024,Number(get("size","300"))||300)),margin:2}); setQrImage(dataUrl); result="QR code generated. Use the Download QR button below."; break;}
        case "url-parser": {const u=new URL(text.trim()); result=JSON.stringify({href:u.href,protocol:u.protocol,username:u.username,password:u.password,hostname:u.hostname,port:u.port,pathname:u.pathname,search:u.search,searchParams:Object.fromEntries(u.searchParams.entries()),hash:u.hash,origin:u.origin},null,2); break;}
        case "meta-tag-generator": {const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"); const t=esc(get("title")),d=esc(get("description")),u=esc(get("url")),im=esc(get("image")); result=`<title>${t}</title>\n<meta name="description" content="${d}">\n<link rel="canonical" href="${u}">\n<meta property="og:title" content="${t}">\n<meta property="og:description" content="${d}">\n<meta property="og:url" content="${u}">\n<meta property="og:image" content="${im}">\n<meta name="twitter:card" content="summary_large_image">`; break;}
        case "robots-txt-generator": result=`User-agent: *\nAllow: /\n${get("disallow").split(/\r?\n/).filter(Boolean).map(x=>`Disallow: ${x.trim()}`).join("\n")}\n${get("sitemap")?`Sitemap: ${get("sitemap")}`:""}`; break;
        case "sitemap-generator": {const urls=get("urls",text).split(/\r?\n/).map(x=>x.trim()).filter(Boolean); urls.forEach(x=>new URL(x)); result=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(x=>`  <url><loc>${x.replace(/&/g,"&amp;")}</loc></url>`).join("\n")}\n</urlset>`; break;}
        case "markdown-previewer": result=markdownToHtml(text); break;
        case "notes-pad": result="Notes are saved automatically in this browser."; break;
        case "stopwatch": case "countdown-timer": case "pomodoro-timer": result="Use the timer controls below."; break;
        case "qr-code-reader": {if(!file)throw new Error("Choose an image containing a QR code."); const jsQR=(await import("jsqr")).default; const img=await createImageBitmap(file); const canvas=document.createElement("canvas"); canvas.width=img.width;canvas.height=img.height;const ctx=canvas.getContext("2d"); if(!ctx)throw new Error("Could not read image.");ctx.drawImage(img,0,0);const data=ctx.getImageData(0,0,img.width,img.height);const code=jsQR(data.data,data.width,data.height);if(!code)throw new Error("No QR code was detected in this image.");result=code.data;break;}
        case "image-to-base64": {if(!file)throw new Error("Choose an image file."); result=await new Promise<string>((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result));r.onerror=()=>reject(new Error("Could not read file."));r.readAsDataURL(file);});break;}
        case "color-picker": case "image-compressor": case "image-resizer": case "image-cropper": case "image-converter": {if(!file)throw new Error("Choose an image file."); const img=await createImageBitmap(file);const canvas=document.createElement("canvas");const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Canvas is unavailable."); let sx=0,sy=0,sw=img.width,sh=img.height,dw=img.width,dh=img.height;
          if(slug==="image-resizer"){dw=Number(get("width","800"));dh=Number(get("height","600"));if(!Number.isInteger(dw)||!Number.isInteger(dh)||dw<1||dh<1||dw>10000||dh>10000)throw new Error("Enter valid dimensions from 1 to 10,000 pixels.");}
          if(slug==="image-cropper"){sx=Math.max(0,Number(get("x","0")));sy=Math.max(0,Number(get("y","0")));sw=Math.min(img.width-sx,Number(get("width","300")));sh=Math.min(img.height-sy,Number(get("height","300")));if(sw<=0||sh<=0)throw new Error("Crop area is outside the image.");dw=sw;dh=sh;}
          canvas.width=dw;canvas.height=dh;ctx.drawImage(img,sx,sy,sw,sh,0,0,dw,dh);
          if(slug==="color-picker"){setImageUrl(URL.createObjectURL(file));result=`Image loaded: ${img.width} × ${img.height}. Click the preview to pick a colour.`;}
          else {const mime=slug==="image-converter"?get("mode","image/png"):slug==="image-compressor"?"image/jpeg":"image/png";const quality=slug==="image-compressor"?Math.max(.1,Math.min(1,Number(get("quality",".75"))||.75)):.92;const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error("Image export failed.")),mime,quality));downloadBlob(blob,`dailytools-${slug}.${mime.split("/")[1]}`);result=`Done. Original: ${img.width} × ${img.height}. Output: ${dw} × ${dh}. File size: ${(blob.size/1024).toFixed(1)} KB.`;}break;}
        case "pdf-page-counter": case "merge-pdf": case "split-pdf": case "compress-pdf": case "rotate-pdf": case "images-to-pdf": {const {PDFDocument,degrees}=await import("pdf-lib");
          if(slug==="images-to-pdf"){if(!files.length)throw new Error("Choose one or more image files.");const pdf=await PDFDocument.create();for(const f of files){const bitmap=await createImageBitmap(f);const canvas=document.createElement("canvas");canvas.width=bitmap.width;canvas.height=bitmap.height;const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Could not process an image.");ctx.drawImage(bitmap,0,0);const png=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error("Could not convert image.")),"image/png"));const img=await pdf.embedPng(await png.arrayBuffer());const page=pdf.addPage([img.width,img.height]);page.drawImage(img,{x:0,y:0,width:img.width,height:img.height});}downloadBlob(new Blob([await pdf.save() as BlobPart],{type:"application/pdf"}),"images.pdf");result=`Created PDF with ${files.length} image page(s).`;break;}
          if(!files.length)throw new Error("Choose at least one PDF.");const docs=await Promise.all(files.map(async f=>PDFDocument.load(await f.arrayBuffer())));
          if(slug==="pdf-page-counter"){result=`${docs[0].getPageCount()} page(s)`;break;}
          if(slug==="merge-pdf"){if(docs.length<2)throw new Error("Select at least two PDF files.");const out=await PDFDocument.create();for(const doc of docs){const pages=await out.copyPages(doc,doc.getPageIndices());pages.forEach(p=>out.addPage(p));}downloadBlob(new Blob([await out.save() as BlobPart],{type:"application/pdf"}),"merged.pdf");result=`Merged ${docs.length} PDFs.`;break;}
          const doc=docs[0];if(slug==="split-pdf"){const indices=parsePages(get("pages"),doc.getPageCount());if(!indices.length)throw new Error("Enter pages to extract.");const out=await PDFDocument.create();const pages=await out.copyPages(doc,indices);pages.forEach(p=>out.addPage(p));downloadBlob(new Blob([await out.save() as BlobPart],{type:"application/pdf"}),"split.pdf");result=`Extracted ${indices.length} page(s).`;break;}
          if(slug==="rotate-pdf"){const deg=Number(get("degrees","90"));doc.getPages().forEach(p=>p.setRotation(degrees((p.getRotation().angle+deg)%360)));downloadBlob(new Blob([await doc.save() as BlobPart],{type:"application/pdf"}),"rotated.pdf");result=`Rotated ${doc.getPageCount()} page(s) by ${deg} degrees.`;break;}
          if(slug==="compress-pdf"){downloadBlob(new Blob([await doc.save({useObjectStreams:true,addDefaultPage:false}) as BlobPart],{type:"application/pdf"}),"optimized.pdf");result="PDF re-saved with object streams. Compression is document-dependent and the resulting file may not be smaller.";break;}
          break;}
        default: throw new Error("This tool does not have a processor yet.");
      }
      if(result) setOutput(result);
    } catch(e) { setError(e instanceof Error?e.message:"Something went wrong. Check your input and try again."); }
    finally { setBusy(false); }
  };

  const onFiles = (list:FileList|null) => {if(!list)return;const arr=Array.from(list);setFiles(arr);setFile(arr[0]||null);setImageUrl(URL.createObjectURL(arr[0]));setOutput("");setError("");};
  const handleImageClick = (e:MouseEvent<HTMLImageElement>) => {if(slug!=="color-picker"||!canvasRef.current||!imageRef.current)return;const img=imageRef.current;const rect=img.getBoundingClientRect();const x=Math.floor((e.clientX-rect.left)/rect.width*img.naturalWidth);const y=Math.floor((e.clientY-rect.top)/rect.height*img.naturalHeight);const c=canvasRef.current;c.width=img.naturalWidth;c.height=img.naturalHeight;const ctx=c.getContext("2d");if(ctx){ctx.drawImage(img,0,0);const p=ctx.getImageData(x,y,1,1).data;setOutput(`HEX: #${[p[0],p[1],p[2]].map(v=>v.toString(16).padStart(2,"0")).join("").toUpperCase()}\nRGB: ${p[0]}, ${p[1]}, ${p[2]}`);}};

  if (slug === "pdf-editor") return <PdfEditor />;

  return <div className="workbench">
    <p className="workbench-intro">{descriptions[slug] || "Enter your content below and run the tool. Processing happens locally in your browser whenever possible."}</p>
    {slug==="notes-pad" ? <textarea className="workbench-textarea" rows={12} value={note} onChange={e=>setNote(e.target.value)} placeholder="Write your notes here. They are saved in this browser..." /> : null}
    {slug==="stopwatch"||slug==="countdown-timer"||slug==="pomodoro-timer" ? <div className="timer-panel"><strong>{slug==="stopwatch"?formatTime(timer):formatTime(timer||Number(get(slug==="pomodoro-timer"?"work":"seconds",slug==="pomodoro-timer"?"25":"60"))*(slug==="pomodoro-timer"?60:1))}</strong><div className="workbench-actions"><button className="button-primary" onClick={()=>{if(slug!=="stopwatch"&&timer===0)setTimer(Number(get(slug==="pomodoro-timer"?(pomodoroBreak?"break":"work"):"seconds",slug==="pomodoro-timer"?(pomodoroBreak?"5":"25"):"60"))*(slug==="pomodoro-timer"?60:1));setRunning(!running);}}>{running?"Pause":"Start"}</button><button className="button-secondary" onClick={()=>{setRunning(false);setTimer(0);setLaps([]);setPomodoroBreak(false);}}>Reset</button>{slug==="pomodoro-timer"&&<span className="pomodoro-phase">{pomodoroBreak?"Break session":"Focus session"}</span>}{slug==="stopwatch"&&<button className="button-secondary" onClick={()=>setLaps(v=>[...v,timer])}>Lap</button>}</div>{laps.map((l,i)=><p key={i}>Lap {i+1}: {formatTime(l)}</p>)}</div>:null}
    {slug==="markdown-previewer"?<div className="markdown-grid"><textarea className="workbench-textarea" rows={12} value={text} onChange={e=>setText(e.target.value)} placeholder="# Heading\n\nWrite **Markdown** here..."/><div className="markdown-output" dangerouslySetInnerHTML={{__html:markdownToHtml(text)}}/></div>:null}
    {slug!=="notes-pad"&&slug!=="stopwatch"&&slug!=="countdown-timer"&&slug!=="pomodoro-timer"&&slug!=="markdown-previewer"? <>
      {(!needsFiles||["word-counter","case-converter","text-diff","remove-duplicate-lines","text-sorter","lorem-ipsum","json-formatter","json-minifier","base64-encoder-decoder","url-encoder-decoder","html-entity-encoder","password-strength-checker","sha-hash-generator","text-hash-generator","qr-code-generator","url-parser"].includes(slug)) && !["qr-wifi-generator"].includes(slug) ? <label className="workbench-label">{slug==="standard-calculator"?"":slug==="url-parser"?"URL to parse":slug.includes("hash")||slug==="password-strength-checker"?"Text input":"Input text"}<textarea className="workbench-textarea" rows={slug==="word-counter"||slug==="text-diff"||slug==="markdown-previewer"?9:6} value={text} onChange={e=>setText(e.target.value)} placeholder={slug==="json-formatter"||slug==="json-minifier"?'{\n  "hello": "world"\n}':slug==="password-strength-checker"?"Enter a password to check locally":"Type or paste here..."}/></label>:null}
      {fieldList.length>0&&<div className="workbench-fields">{fieldList.map(f=><label className="workbench-label" key={f.key}>{f.label}{f.type==="select"?<select className="workbench-input" value={get(f.key,f.value||"")} onChange={e=>set(f.key,e.target.value)}>{f.options?.map(o=><option key={o}>{o}</option>)}</select>:<input className="workbench-input" type={f.type||"text"} value={get(f.key,f.value||"")} placeholder={f.placeholder} onChange={e=>set(f.key,e.target.value)}/>}</label>)}</div>}
      {needsFiles&&<label className="file-drop"><Upload size={20}/><span>{files.length?`${files.length} file(s) selected`:`Choose ${isPdf?"PDF or image": "an image"} file${slug==="merge-pdf"||slug==="images-to-pdf"?"s":""}`}</span><input type="file" accept={slug==="images-to-pdf"?"image/*":isPdf?"application/pdf":"image/*"} multiple={slug==="merge-pdf"||slug==="images-to-pdf"} onChange={e=>onFiles(e.target.files)}/></label>}
      {imageUrl&&isImage&&<div className="image-preview"><div style={{position:"relative",width:"min(100%, 720px)",height:360}}><Image unoptimized fill ref={imageRef} src={imageUrl} alt="Selected upload preview" onClick={handleImageClick} style={{objectFit:"contain",cursor:"crosshair"}}/></div>{slug==="color-picker"&&<small>Click anywhere on the image to pick its colour.</small>}</div>}
      <div className="workbench-actions"><button className="button-primary" onClick={process} disabled={busy}><Play size={15}/>{busy?"Working…":"Run tool"}</button><button className="button-secondary" onClick={()=>{setText("");setOutput("");setError("");setFields({});setFile(null);setFiles([]);setQrImage("");}}><RotateCcw size={15}/> Clear</button></div>
    </>:null}
    {error&&<div className="workbench-message error"><AlertCircle size={17}/>{error}</div>}
    {output&&<div className="workbench-result"><div className="workbench-result-head"><strong><CheckCircle2 size={16}/> Result</strong><div><button className="icon-button" onClick={()=>copy()} title="Copy result"><Copy size={15}/></button><button className="icon-button" onClick={()=>download(output,`${slug}-result.${slug.includes("json")?"json":slug.includes("robots")?"txt":slug.includes("sitemap")?"xml":"txt"}`,slug.includes("sitemap")?"application/xml":"text/plain")} title="Download result"><Download size={15}/></button></div></div><pre>{output}</pre></div>}
    {qrImage&&<div className="qr-result"><Image unoptimized src={qrImage} alt="Generated QR code" width={180} height={180}/><button className="button-secondary" onClick={()=>{const a=document.createElement("a");a.href=qrImage;a.download="dailytools-qr.png";a.click();}}><Download size={15}/> Download QR</button></div>}
    <canvas ref={canvasRef} hidden/>
    <p className="privacy-hint"><CheckCircle2 size={14}/> Your inputs are processed in this browser unless a tool explicitly needs an external library loaded by the page. Files are not uploaded to a DailyTools server.</p>
  </div>;
}

function calculateExpression(input:string):number {
  const tokens=input.match(/\d+(?:\.\d+)?|[()+*/%\-]/g)||[];
  if(tokens.join("")!==input.replace(/\s/g,"")) throw new Error("Expression contains unsupported characters.");
  let i=0;
  const factor=():number=>{const t=tokens[i++];if(t==="+")return factor();if(t==="-")return -factor();if(t==="("){const v=expression();if(tokens[i++]!==")")throw new Error("Missing closing parenthesis.");return v;}const n=Number(t);if(!t||!Number.isFinite(n))throw new Error("Expected a number.");return n;};
  const term=():number=>{let v=factor();while(["*","/","%"].includes(tokens[i])){const op=tokens[i++],r=factor();v=op==="*"?v*r:op==="/"?v/r:v%r;}return v;};
  const expression=():number=>{let v=term();while(tokens[i]==="+"||tokens[i]==="-"){const op=tokens[i++],r=term();v=op==="+"?v+r:v-r;}return v;};
  const result=expression();if(i!==tokens.length||!Number.isFinite(result))throw new Error("Enter a valid finite arithmetic expression.");return result;
}
function formatTime(total:number){const n=Math.max(0,total);return `${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`;}
function markdownToHtml(md:string){const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return esc(md).split(/\n/).map(line=>{if(line.startsWith("### "))return `<h3>${line.slice(4)}</h3>`;if(line.startsWith("## "))return `<h2>${line.slice(3)}</h2>`;if(line.startsWith("# "))return `<h1>${line.slice(2)}</h1>`;if(line.startsWith("> "))return `<blockquote>${line.slice(2)}</blockquote>`;if(line.startsWith("- "))return `<p>• ${line.slice(2)}</p>`;return `<p>${line.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>").replace(/`(.+?)`/g,"<code>$1</code>")||"&nbsp;"}</p>`;}).join("");}
