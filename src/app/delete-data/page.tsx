import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { config } from "@/config";

export const metadata: Metadata = { title: "Delete Your Data", description: `How to delete your ${config.siteName} data.` };

export default function Page() {
  return (
    <Legal title="Delete Your Data">
      <p>{config.siteName} has no accounts and stores <strong>nothing on any server</strong>. We hold no personal data about you, so there is nothing for us to delete on our side.</p>
      <h2>How to remove all game data</h2>
      <ol>
        <li><strong>Android:</strong> Settings → Apps → {config.siteName} → Storage → Clear data, or simply uninstall the app.</li>
        <li><strong>iOS:</strong> Press and hold the app icon → Remove App → Delete App.</li>
      </ol>
      <p>Uninstalling removes your coins, best score, unlocked items and settings from your device permanently.</p>
      <h2>Questions</h2>
      <p>Contact <a href={`mailto:${config.supportEmail}`}>{config.supportEmail}</a>.</p>
    </Legal>
  );
}
