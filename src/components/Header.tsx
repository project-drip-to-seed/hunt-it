import Link from "next/link";
import { config } from "@/config";

export default function Header() {
  return (
    <header className="header">
      <div className="container bar">
        <Link href="/" className="brand"><img src="/icon.png" alt="" width={32} height={32} style={{borderRadius:8,verticalAlign:"middle",marginRight:8}} />{config.siteName}</Link>
        <nav className="nav">
          <Link href="/play">Play Now</Link>
          <Link href="/#features">Features</Link>
          <Link href="/#screenshots">Screenshots</Link>
          <Link href="/#faq">FAQ</Link>
          <Link href="/support">Support</Link>
        </nav>
      </div>
    </header>
  );
}
