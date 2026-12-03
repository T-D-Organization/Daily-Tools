import type { LucideIcon } from "lucide-react";

export type ToolStatus = "available" | "planned";
export type CategoryId =
  | "image"
  | "pdf"
  | "text"
  | "developer"
  | "calculator"
  | "security"
  | "web"
  | "everyday";

export interface ToolDefinition {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: CategoryId;
  icon: LucideIcon;
  keywords: string[];
  phase: number;
  status: ToolStatus;
  featured?: boolean;
}

export interface CategoryDefinition {
  id: CategoryId;
  name: string;
  description: string;
  icon: LucideIcon;
  accent: string;
}
