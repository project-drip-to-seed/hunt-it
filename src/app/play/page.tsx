import type { Metadata } from "next";
import PlayFrame from "./PlayFrame";

export const metadata: Metadata = {
  title: "Play Hunt.it online",
  description: "Play Hunt.it, the Christmas endless runner, right in your browser. Free, no sign-up.",
};

export default function PlayPage() {
  return (
    <section className="container play">
      <h1>Play Hunt.it</h1>
      <p className="muted">Free in your browser. Arrow keys / swipe to move, Up to jump, Down to slide. Progress saves on this device.</p>
      <PlayFrame />
    </section>
  );
}
