import type { Metadata } from "next";
import { ToolDirectory } from "@/components/tool-directory";

export const metadata: Metadata = { title: "All Tools", description: "Browse the DailyTools collection of free online utilities." };

export default function ToolsPage() {
  return <section className="page-section">
    <div className="page-heading"><span className="section-kicker">THE TOOLBOX</span><h1>All tools</h1><p>Find the right utility for the task at hand.</p></div>
    <ToolDirectory />
  </section>;
}
