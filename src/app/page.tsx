import fs from "fs";
import path from "path";
import Image from "next/image";
import { config } from "@/config";
import StoreButtons from "@/components/StoreButtons";
import Faq from "@/components/Faq";

const features = [
  ["🎅", "Chase Santa", "Race through snowy 3D worlds and catch up with Santa."],
  ["🎁", "Collect Gifts", "Grab gifts and coins to climb the leaderboard of your own best scores."],
  ["⚡", "Power-ups", "Magnets, shields and boosts to keep your run alive."],
  ["👒", "Wardrobe", "Unlock skins, outfits, hats, trails and cute pets."],
  ["📦", "Daily Chest", "Open a free chest every day for bonus rewards."],
  ["🎯", "Missions", "Complete missions to earn extra coins."],
  ["📴", "Offline", "No internet needed. No ads. No purchases."],
  ["🔒", "Private", "No accounts, no tracking, nothing leaves your device."],
];

function getScreenshots(): string[] {
  try {
    const dir = path.join(process.cwd(), "public", "screenshots");
    return fs.readdirSync(dir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort();
  } catch {
    return [];
  }
}

export default function Home() {
  const shots = getScreenshots();
  return (
    <>
      <section className="hero">
        <div className="container">
          <Image src="/icon.png" alt="Hunt.it icon" width={120} height={120} className="appicon" priority />
          <h1>{config.siteName}</h1>
          <p className="lead">{config.tagline}</p>
          <p className="muted">{config.description}</p>
          <StoreButtons />
          <div><a className="btn-play" href="/play">▶ Play in your browser</a></div>
        </div>
      </section>

      <section id="features" className="container section">
        <h2>Features</h2>
        <div className="grid">
          {features.map(([icon, t, d]) => (
            <div className="card" key={t}><div className="ico">{icon}</div><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section id="screenshots" className="container section">
        <h2>Screenshots</h2>
        {shots.length > 0 ? (
          <div className="shots">
            {shots.map((s) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={s} src={`/screenshots/${s}`} alt={`${config.siteName} screenshot`} loading="lazy" />
            ))}
          </div>
        ) : (
          <p className="muted">Screenshots coming soon.</p>
        )}
      </section>

      <section id="faq" className="container section">
        <h2>FAQ</h2>
        <Faq />
      </section>
    </>
  );
}
