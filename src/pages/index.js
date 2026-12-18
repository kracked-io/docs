import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const cards = [
  { to: '/start#your-first-map', img: 'img/card-map.webp', title: 'Make a game', text: 'Shape terrain, place objects and set up game modes in Kracked Studio, then publish it for everyone to play.' },
  { to: '/mods', img: 'img/dockyard.webp', title: 'Make a mod', text: 'Swap the game\'s models, textures, sounds and interface in any game, official or custom.' },
  { to: '/ai', img: 'img/card-ai.webp', title: 'Build with AI', text: 'Let Claude Code or Codex build, edit and play-test your game through the editor\'s tools.' }
];

export default function Home() {
  return (
    <Layout description="Make games and mods for Kracked">
      <header className={styles.hero}>
        <div className={styles.inner}>
          <h1 className={styles.title}>Kracked <span>.io</span></h1>
          <p className={styles.tagline}>Build games and mods for Kracked.</p>
          <div className={styles.actions}>
            <Link className="button button--primary" to="/start">Get started</Link>
            <Link className="button button--secondary button--outline" href="https://kracked.io/editor.html">Open the editor</Link>
          </div>
        </div>
      </header>
      <main className={styles.cards}>
        {cards.map((c) => (
          <Link key={c.to} to={c.to} className={styles.card}>
            <img src={c.img} alt="" loading="lazy" />
            <div>
              <h2>{c.title}</h2>
              <p>{c.text}</p>
            </div>
          </Link>
        ))}
      </main>
    </Layout>
  );
}
