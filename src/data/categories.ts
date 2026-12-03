import {
  Calculator, Code2, FileText, Image as ImageIcon, LockKeyhole,
  QrCode, Sparkles, Type,
} from "lucide-react";
import type { CategoryDefinition } from "@/types/tool";

export const categories: CategoryDefinition[] = [
  { id: "image", name: "Image Tools", description: "Compress, resize, convert and inspect images.", icon: ImageIcon, accent: "violet" },
  { id: "pdf", name: "PDF Tools", description: "Organize and work with PDF documents.", icon: FileText, accent: "rose" },
  { id: "text", name: "Text Tools", description: "Clean, count, compare and transform text.", icon: Type, accent: "blue" },
  { id: "developer", name: "Developer Tools", description: "Quick utilities for everyday development work.", icon: Code2, accent: "cyan" },
  { id: "calculator", name: "Calculators & Converters", description: "Useful calculations, dates and unit conversions.", icon: Calculator, accent: "amber" },
  { id: "security", name: "Security Tools", description: "Browser-based generators and cryptographic helpers.", icon: LockKeyhole, accent: "emerald" },
  { id: "web", name: "Web & QR Tools", description: "QR codes, URLs and website configuration helpers.", icon: QrCode, accent: "indigo" },
  { id: "everyday", name: "Everyday Tools", description: "Small utilities for focus and daily productivity.", icon: Sparkles, accent: "orange" },
];
