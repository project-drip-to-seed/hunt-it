import { config } from "@/config";

export default function StoreButtons() {
  return (
    <div className="stores">
      <a className="store" href={config.playStoreUrl} target="_blank" rel="noopener noreferrer">
        <span className="small">GET IT ON</span><span className="big">Google Play</span>
      </a>
      <a className="store" href={config.appStoreUrl} target="_blank" rel="noopener noreferrer">
        <span className="small">Download on the</span><span className="big">App Store</span>
      </a>
    </div>
  );
}
