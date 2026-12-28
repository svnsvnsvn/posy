import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import Logo, { LogoMark } from '../components/Logo';
import chatLight from '../chat_light.png';
import chatDark from '../chat_dark.png';
import chatLightPhone from '../chat_light_phone.png';
import chatDarkPhone from '../chat_dark_phone.png';
import './Landing.css';

const FEATURES = [
  ['Chat', 'Pick the files that matter and ask in plain words. Every answer lists the files it came from.'],
  ['Search', 'Look for exact words across everything your team has uploaded.'],
  ['Folders', 'Posy suggests where a new file belongs and tells you when you already have a near copy.'],
  ['Tasks', 'Hand out work with due dates. Posy suggests reminders from what your files say.'],
  ['Workspaces', 'Give each team its own space with roles, invites and an activity log.'],
];

function Landing() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  return (
    <div className="landing">
      <header className="landing-hero">
        <nav className="landing-nav" aria-label="Main">
          <Link to="/" aria-label="Posy home"><Logo className="landing-logo" /></Link>
          <div>
            <button
              type="button"
              className="landing-theme"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <Link to="/login" className="landing-login">Log in</Link>
          </div>
        </nav>

        <LogoMark className="landing-flower" />

        <div className="landing-intro">
          <h1>Ask your team’s documents.</h1>
          <p>Someone already wrote the answer down. Posy finds it and shows you which file it came from.</p>
          <Link to="/login" className="landing-start">Get started</Link>
        </div>
        <picture className="landing-chat">
          <source media="(max-width: 600px)" width="390" height="652" srcSet={darkMode ? chatDarkPhone : chatLightPhone} />
          <img
            src={darkMode ? chatDark : chatLight}
            width="783"
            height="548"
            alt="A chat in Posy. Someone asks for the last day to order for the holidays. Posy answers December 20 and lists the file Holiday hours.pdf under it."
          />
        </picture>
      </header>

      <main>
        <section className="landing-features">
          <h2>What Posy does</h2>
          <dl>
            {FEATURES.map(([name, text]) => (
              <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </section>

        <section className="landing-files">
          <h2>Where your files go</h2>
          <p>Your files stay in the storage your team sets up. By default, the search index is built on your own server too.</p>
          <p>If your team turns on a language model to write answers, only the passages it needs are sent to that provider. Leave it off and Posy shows you the passages instead.</p>
        </section>
      </main>

      <footer className="landing-footer">
        <Logo className="landing-logo" />
        <p>Made by Ann Ubaka, Brittany Lee and Eltonia Leonard. The shop in the picture is made up.</p>
      </footer>
    </div>
  );
}

export default Landing;
