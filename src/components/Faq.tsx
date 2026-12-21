export const faqs = [
  { q: "Is Hunt.it really free?", a: "Yes. It is completely free, with no ads and no in-app purchases. Coins are earned only by playing." },
  { q: "Do I need an internet connection?", a: "No. Hunt.it works fully offline and never uses the network." },
  { q: "Does the game collect my data?", a: "No. There are no accounts, no analytics and no ads. Your progress is stored only on your device." },
  { q: "Will I lose progress if I uninstall?", a: "Progress is stored locally, so uninstalling the app removes it. There is no cloud backup." },
  { q: "Is it suitable for kids?", a: "Yes. The game collects no personal data and is safe for all ages." },
];

export default function Faq() {
  return (
    <div className="faq">
      {faqs.map((f) => (
        <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
      ))}
    </div>
  );
}
