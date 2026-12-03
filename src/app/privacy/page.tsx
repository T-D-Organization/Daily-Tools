import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy" };
export default function PrivacyPage() {
  return <section className="page-section prose-page"><div className="page-heading"><span className="section-kicker">PRIVACY</span><h1>A privacy-first approach.</h1><p>DailyTools is designed to keep everyday tasks on your device wherever practical.</p></div>
    <div className="prose-content">
      <h2>Local processing</h2><p>Many planned utilities are intended to process input directly in your browser. When a feature works locally, your files should not need to be uploaded to a DailyTools server.</p>
      <h2>Browser storage</h2><p>Favorites and preferences may be stored in your browser using local storage. This information stays in that browser profile and is not synced to an account.</p>
      <h2>External services</h2><p>Some future features may need an external service or network request. Those features must explain what information is sent and why before release.</p>
      <h2>Current project status</h2><p>This is the initial project foundation. No analytics, advertising scripts, user accounts or file-upload backend are included in Phase 1. This page describes the intended approach, not a substitute for a deployment-specific legal review.</p>
    </div>
  </section>;
}
