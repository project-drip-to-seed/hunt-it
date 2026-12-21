import Link from "next/link";
import { config } from "@/config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot">
        <div><img src="/pyrogames.png" alt="PyroGames" height={28} style={{height:28,width:"auto",display:"block",marginBottom:8}} />© {new Date().getFullYear()} {config.company}. {config.siteName} is a trademark of {config.company}.</div>
        <nav className="nav">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/support">Support</Link>
          <Link href="/delete-data">Delete Data</Link>
        </nav>
      </div>
    </footer>
  );
}
