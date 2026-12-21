import type { Metadata } from "next";
import Legal from "@/components/Legal";
import Faq from "@/components/Faq";
import { config } from "@/config";

export const metadata: Metadata = { title: "Support", description: `Get help with ${config.siteName}.` };

export default function Page() {
  return (
    <Legal title="Support">
      <h2>Contact us</h2>
      <p>Found a bug or have a suggestion? Email <a href={`mailto:${config.supportEmail}`}>{config.supportEmail}</a> with your device model and OS version.</p>
      <h2>Reset your progress</h2>
      <p>Progress is stored only on your device. To reset it, clear the app’s data (Android: Settings → Apps → {config.siteName} → Storage → Clear data) or uninstall and reinstall the app (iOS).</p>
      <h2>Uninstalling</h2>
      <p>Uninstalling the app permanently deletes all locally stored game data. See <a href="/delete-data">Delete Data</a>.</p>
      <h2>Frequently asked questions</h2>
      <Faq />
    </Legal>
  );
}
