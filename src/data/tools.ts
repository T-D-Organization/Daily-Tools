import {
  Image, FileText, Type, Code2, Calculator, LockKeyhole, QrCode,
  ScanLine, Crop, Maximize, FileImage, Palette, Files, Scissors,
  Minimize2, RotateCw, FilePlus2, Hash, CaseSensitive, GitCompare,
  ListFilter, ArrowDownAZ, AlignLeft, Braces, Binary, Link, Fingerprint,
  Code, Percent, CalendarDays, Ruler, Clock, KeyRound, ShieldCheck,
  Dices, Ticket, Globe, Tags, Bot, Timer, NotebookPen,
  BookOpenText, Wifi, TimerReset, FileEdit, type LucideIcon,
} from "lucide-react";
import type { CategoryId, ToolDefinition } from "@/types/tool";

const iconMap: Record<string, LucideIcon> = {
  Image, FileText, Type, Code2, Calculator, LockKeyhole, QrCode,
  ScanLine, Crop, Maximize, FileImage, Palette, Files, Scissors,
  Minimize2, RotateCw, FilePlus2, Hash, CaseSensitive, GitCompare,
  ListFilter, ArrowDownAZ, AlignLeft, Braces, Binary, Link, Fingerprint,
  Code, Percent, CalendarDays, Ruler, Clock, KeyRound, ShieldCheck,
  Dices, Ticket, Globe, Tags, Bot, Timer, NotebookPen, BookOpenText, Wifi,
  TimerReset, FileEdit,
};

type RawTool = Omit<ToolDefinition, "icon" | "status"> & { iconName: keyof typeof iconMap };

const rawTools: RawTool[] = [
  { id:"pdf-editor", name:"PDF Editor", slug:"pdf-editor", description:"Edit PDF pages, add text, and visually cover and replace existing text.", category:"pdf", iconName:"FileEdit", keywords:["edit pdf","replace text","annotate","whiteout","pages"], phase:4, featured:true },
  { id:"image-compressor", name:"Image Compressor", slug:"image-compressor", description:"Reduce image file size while keeping visual quality.", category:"image", iconName:"Image", keywords:["compress","jpg","png","webp","image size"], phase:3, featured:true },
  { id:"image-resizer", name:"Image Resizer", slug:"image-resizer", description:"Resize images to the dimensions you need.", category:"image", iconName:"Maximize", keywords:["resize","dimensions","photo"], phase:3 },
  { id:"image-cropper", name:"Image Cropper", slug:"image-cropper", description:"Crop an image to a custom area or aspect ratio.", category:"image", iconName:"Crop", keywords:["crop","photo","picture"], phase:3 },
  { id:"image-converter", name:"Image Converter", slug:"image-converter", description:"Convert between common browser-supported image formats.", category:"image", iconName:"FileImage", keywords:["jpg","png","webp","convert"], phase:3 },
  { id:"image-to-base64", name:"Image to Base64", slug:"image-to-base64", description:"Convert an image file into a Base64 data string.", category:"image", iconName:"Binary", keywords:["encode","data url","base64"], phase:3 },
  { id:"color-picker", name:"Color Picker", slug:"color-picker", description:"Inspect and copy colors from an image.", category:"image", iconName:"Palette", keywords:["color","palette","hex"], phase:3 },
  { id:"merge-pdf", name:"Merge PDF", slug:"merge-pdf", description:"Combine multiple PDF documents into one file.", category:"pdf", iconName:"Files", keywords:["combine","join","documents"], phase:4 },
  { id:"split-pdf", name:"Split PDF", slug:"split-pdf", description:"Extract selected pages into a new PDF.", category:"pdf", iconName:"Scissors", keywords:["extract","pages","separate"], phase:4 },
  { id:"compress-pdf", name:"Compress PDF", slug:"compress-pdf", description:"Reduce PDF size where safe optimization is possible.", category:"pdf", iconName:"Minimize2", keywords:["reduce","file size"], phase:4 },
  { id:"rotate-pdf", name:"Rotate PDF", slug:"rotate-pdf", description:"Rotate pages in a PDF document.", category:"pdf", iconName:"RotateCw", keywords:["turn","orientation","pages"], phase:4 },
  { id:"images-to-pdf", name:"Images to PDF", slug:"images-to-pdf", description:"Create a PDF document from image files.", category:"pdf", iconName:"FilePlus2", keywords:["jpg","png","document"], phase:4 },
  { id:"pdf-page-counter", name:"PDF Page Counter", slug:"pdf-page-counter", description:"Check the number of pages in a PDF.", category:"pdf", iconName:"Hash", keywords:["pages","count"], phase:4 },
  { id:"word-counter", name:"Word Counter", slug:"word-counter", description:"Count words, characters, sentences and paragraphs.", category:"text", iconName:"Type", keywords:["words","characters","count"], phase:2, featured:true },
  { id:"case-converter", name:"Case Converter", slug:"case-converter", description:"Convert text to uppercase, lowercase and title case.", category:"text", iconName:"CaseSensitive", keywords:["uppercase","lowercase","title"], phase:2 },
  { id:"text-diff", name:"Text Diff", slug:"text-diff", description:"Compare two text blocks and review their differences.", category:"text", iconName:"GitCompare", keywords:["compare","difference"], phase:2 },
  { id:"remove-duplicate-lines", name:"Remove Duplicate Lines", slug:"remove-duplicate-lines", description:"Remove repeated lines from a block of text.", category:"text", iconName:"ListFilter", keywords:["deduplicate","unique","clean"], phase:2 },
  { id:"text-sorter", name:"Text Sorter", slug:"text-sorter", description:"Sort lines alphabetically or reverse their order.", category:"text", iconName:"ArrowDownAZ", keywords:["sort","alphabetical","lines"], phase:2 },
  { id:"lorem-ipsum", name:"Lorem Ipsum Generator", slug:"lorem-ipsum", description:"Generate placeholder copy for designs and prototypes.", category:"text", iconName:"AlignLeft", keywords:["dummy text","placeholder"], phase:2 },
  { id:"json-formatter", name:"JSON Formatter", slug:"json-formatter", description:"Format, validate and inspect JSON data.", category:"developer", iconName:"Braces", keywords:["json","pretty print","validate"], phase:2, featured:true },
  { id:"json-minifier", name:"JSON Minifier", slug:"json-minifier", description:"Remove unnecessary whitespace from JSON.", category:"developer", iconName:"Binary", keywords:["compress","minify"], phase:2 },
  { id:"base64-encoder-decoder", name:"Base64 Encoder / Decoder", slug:"base64-encoder-decoder", description:"Encode text to Base64 or decode Base64 text.", category:"developer", iconName:"Code2", keywords:["base64","encode","decode"], phase:2 },
  { id:"url-encoder-decoder", name:"URL Encoder / Decoder", slug:"url-encoder-decoder", description:"Encode or decode URL components safely.", category:"developer", iconName:"Link", keywords:["uri","percent encoding"], phase:2 },
  { id:"uuid-generator", name:"UUID Generator", slug:"uuid-generator", description:"Generate universally unique identifiers.", category:"developer", iconName:"Fingerprint", keywords:["guid","identifier","random"], phase:2 },
  { id:"html-entity-encoder", name:"HTML Entity Encoder", slug:"html-entity-encoder", description:"Encode and decode HTML entities in text.", category:"developer", iconName:"Code", keywords:["html","entities","escape"], phase:2 },
  { id:"standard-calculator", name:"Standard Calculator", slug:"standard-calculator", description:"Perform everyday arithmetic calculations.", category:"calculator", iconName:"Calculator", keywords:["math","addition","multiplication"], phase:2 },
  { id:"percentage-calculator", name:"Percentage Calculator", slug:"percentage-calculator", description:"Calculate percentages, increases and decreases.", category:"calculator", iconName:"Percent", keywords:["percent","discount","ratio"], phase:2 },
  { id:"age-calculator", name:"Age Calculator", slug:"age-calculator", description:"Calculate the time elapsed between two dates.", category:"calculator", iconName:"CalendarDays", keywords:["birthday","date","years"], phase:2 },
  { id:"date-calculator", name:"Date Calculator", slug:"date-calculator", description:"Calculate date differences and add or subtract days.", category:"calculator", iconName:"CalendarDays", keywords:["days between","calendar"], phase:2 },
  { id:"unit-converter", name:"Unit Converter", slug:"unit-converter", description:"Convert common length, weight and temperature units.", category:"calculator", iconName:"Ruler", keywords:["measurement","metric","imperial"], phase:2 },
  { id:"time-converter", name:"Time Converter", slug:"time-converter", description:"Compare local times across selected time zones.", category:"calculator", iconName:"Clock", keywords:["timezone","world clock"], phase:2 },
  { id:"password-generator", name:"Password Generator", slug:"password-generator", description:"Generate random passwords locally in your browser.", category:"security", iconName:"KeyRound", keywords:["random","secure password"], phase:4 },
  { id:"password-strength-checker", name:"Password Strength Checker", slug:"password-strength-checker", description:"Estimate password strength locally without uploading it.", category:"security", iconName:"ShieldCheck", keywords:["strength","passphrase"], phase:4 },
  { id:"sha-hash-generator", name:"SHA Hash Generator", slug:"sha-hash-generator", description:"Generate SHA-256 and SHA-512 hashes using Web Crypto.", category:"security", iconName:"Hash", keywords:["sha256","sha512","digest"], phase:4 },
  { id:"text-hash-generator", name:"Text Hash Generator", slug:"text-hash-generator", description:"Create cryptographic digests from text input.", category:"security", iconName:"Hash", keywords:["hash","digest","text"], phase:4 },
  { id:"random-number-generator", name:"Random Number Generator", slug:"random-number-generator", description:"Generate random numbers within a chosen range.", category:"security", iconName:"Dices", keywords:["random","number","range"], phase:4 },
  { id:"secure-token-generator", name:"Secure Token Generator", slug:"secure-token-generator", description:"Generate cryptographically strong random tokens.", category:"security", iconName:"Ticket", keywords:["token","crypto","random"], phase:4 },
  { id:"qr-code-generator", name:"QR Code Generator", slug:"qr-code-generator", description:"Create QR codes for text, links and contact details.", category:"web", iconName:"QrCode", keywords:["qr","barcode","link"], phase:5, featured:true },
  { id:"qr-code-reader", name:"QR Code Reader", slug:"qr-code-reader", description:"Read QR codes from uploaded images.", category:"web", iconName:"ScanLine", keywords:["scan","decode","qr"], phase:5 },
  { id:"url-parser", name:"URL Parser", slug:"url-parser", description:"Break a URL into its protocol, host, path and query parts.", category:"web", iconName:"Globe", keywords:["url","query","hostname"], phase:5 },
  { id:"meta-tag-generator", name:"Meta Tag Generator", slug:"meta-tag-generator", description:"Generate HTML metadata for search and social sharing.", category:"web", iconName:"Tags", keywords:["seo","open graph","html"], phase:5 },
  { id:"robots-txt-generator", name:"Robots.txt Generator", slug:"robots-txt-generator", description:"Build a robots.txt file from crawler rules.", category:"web", iconName:"Bot", keywords:["robots","crawler","seo"], phase:5 },
  { id:"sitemap-generator", name:"Sitemap Generator", slug:"sitemap-generator", description:"Generate sitemap XML from a list of page URLs.", category:"web", iconName:"Globe", keywords:["xml","seo","urls"], phase:5 },
  { id:"qr-wifi-generator", name:"Wi-Fi QR Generator", slug:"qr-wifi-generator", description:"Create a QR code that helps devices join a Wi-Fi network.", category:"everyday", iconName:"Wifi", keywords:["wifi","wireless","qr"], phase:5 },
  { id:"stopwatch", name:"Stopwatch", slug:"stopwatch", description:"Measure elapsed time with start, pause and reset controls.", category:"everyday", iconName:"Timer", keywords:["timer","lap","time"], phase:2 },
  { id:"countdown-timer", name:"Countdown Timer", slug:"countdown-timer", description:"Set a countdown for a task or event.", category:"everyday", iconName:"TimerReset", keywords:["countdown","alarm","time"], phase:2 },
  { id:"pomodoro-timer", name:"Pomodoro Timer", slug:"pomodoro-timer", description:"Structure focused work sessions and short breaks.", category:"everyday", iconName:"Timer", keywords:["focus","productivity","study"], phase:2 },
  { id:"notes-pad", name:"Notes Pad", slug:"notes-pad", description:"Write quick notes saved locally in this browser.", category:"everyday", iconName:"NotebookPen", keywords:["notes","memo","notepad"], phase:2 },
  { id:"markdown-previewer", name:"Markdown Previewer", slug:"markdown-previewer", description:"Write Markdown and preview the rendered structure.", category:"everyday", iconName:"BookOpenText", keywords:["markdown","preview","writing"], phase:2 }
];

export const tools: ToolDefinition[] = rawTools.map((tool) => ({
  ...tool,
  icon: iconMap[tool.iconName],
  status: "available",
}));

export const getToolBySlug = (slug: string) => tools.find((tool) => tool.slug === slug);
export const getToolsByCategory = (category: CategoryId) => tools.filter((tool) => tool.category === category);
