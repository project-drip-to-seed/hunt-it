import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { config } from "@/config";

export const metadata: Metadata = { title: "Privacy Policy", description: `Privacy Policy for ${config.siteName} by ${config.company}.` };

export default function Page() {
  return (
    <Legal title="Privacy Policy">
      <p>This Privacy Policy explains how {config.siteName} (package <code>{config.packageId}</code>), published by {config.company} (“we”, “us”), handles information. In short: <strong>we collect no personal data at all.</strong></p>

      <h2>1. Data we collect</h2>
      <p><strong>None.</strong> {config.siteName} does not collect, record, transmit, sell or share any personal or device information. There are no user accounts, no sign-in, and no forms.</p>

      <h2>2. Data stored on your device</h2>
      <p>To let you continue where you left off, the game saves the following <strong>only on your device</strong>: coins, best score, unlocked items (skins, outfits, hats, trails, pets), mission and daily-chest progress, and settings. This data is never sent to us or anyone else.</p>

      <h2>3. No network access</h2>
      <p>The game works fully offline and does not connect to the internet.</p>

      <h2>4. No third parties, ads or analytics</h2>
      <p>The game contains no advertising, no analytics, no crash-reporting services, no social SDKs and no third-party tracking. There are no in-app purchases; coins are earned by playing only.</p>

      <h2>5. Permissions</h2>
      <p>The app requests no device permissions (no location, contacts, camera, microphone, storage or similar).</p>

      <h2>6. Children</h2>
      <p>The game is not directed specifically at children, but because it collects no personal data of any kind, it is safe for players of all ages. We do not knowingly collect information from anyone, including children under 13 (COPPA) or under 16 (GDPR).</p>

      <h2>7. Security</h2>
      <p>Because no data leaves your device, there is no server-side data to breach. Locally saved progress is protected by your device’s own security and operating-system sandboxing.</p>

      <h2>8. Your rights (GDPR, CCPA and similar laws)</h2>
      <p>Under the GDPR (EU/UK) and the CCPA/CPRA (California) you may have rights to access, correct, delete or port your data, or to opt out of its sale or sharing. We hold <strong>no personal data about you</strong>, so there is nothing to access, correct, delete or port, and we <strong>do not sell or share</strong> personal information. You can erase all locally stored game data at any time by uninstalling the app (see <a href="/delete-data">Delete Data</a>).</p>

      <h2>9. Changes to this policy</h2>
      <p>We may update this policy from time to time. Changes will be posted on this page with a new “Last updated” date.</p>

      <h2>10. Contact</h2>
      <p>Questions? Email <a href={`mailto:${config.supportEmail}`}>{config.supportEmail}</a>.</p>
    </Legal>
  );
}
