import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { config } from "@/config";

export const metadata: Metadata = { title: "Terms of Service", description: `Terms of Service for ${config.siteName}.` };

export default function Page() {
  return (
    <Legal title="Terms of Service">
      <p>By downloading or using {config.siteName} (the “App”), published by {config.company}, you agree to these terms.</p>
      <h2>1. License</h2>
      <p>We grant you a personal, non-exclusive, non-transferable, revocable license to install and use the App on your devices for non-commercial entertainment.</p>
      <h2>2. Restrictions</h2>
      <p>You may not copy, modify, reverse engineer, decompile, redistribute or sell the App or its assets, except where applicable law permits.</p>
      <h2>3. Free app, virtual items</h2>
      <p>The App is free. It has no in-app purchases; coins and unlockable items are virtual, earned by playing, have no cash value and cannot be exchanged.</p>
      <h2>4. Intellectual property</h2>
      <p>The App, its artwork, code, audio and name are owned by {config.company} or its licensors and protected by intellectual-property laws.</p>
      <h2>5. Privacy</h2>
      <p>Your use is also governed by our <a href="/privacy-policy">Privacy Policy</a>.</p>
      <h2>6. Disclaimer</h2>
      <p>The App is provided “as is” and “as available” without warranties of any kind. We do not guarantee it will be error-free or uninterrupted.</p>
      <h2>7. Limitation of liability</h2>
      <p>To the maximum extent permitted by law, {config.company} is not liable for any indirect, incidental or consequential damages arising from your use of the App.</p>
      <h2>8. Changes and termination</h2>
      <p>We may update the App or these terms at any time. Continued use after changes means you accept them. You may stop using the App at any time by uninstalling it.</p>
      <h2>9. Contact</h2>
      <p><a href={`mailto:${config.supportEmail}`}>{config.supportEmail}</a></p>
    </Legal>
  );
}
