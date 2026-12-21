import { config } from "@/config";

export default function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="container legal">
      <h1>{title}</h1>
      <p className="muted">Last updated: {config.lastUpdated}</p>
      {children}
    </article>
  );
}
