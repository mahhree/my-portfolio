import { PRICES, fmt } from '../constants/data';

const outlineBtn = (color) => ({
  background: 'transparent',
  color,
  border: `2px solid ${color}`,
  padding: '10px 22px',
  borderRadius: 30,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
});

const Work = ({ onAddItem }) => {
  return (
    <section id="work" style={{ padding: '72px 48px', maxWidth: 820, margin: '0 auto' }}>
      <p style={{ fontSize: 11, letterSpacing: 3, color: '#9B7B5A', textTransform: 'uppercase', marginBottom: 8 }}>
        About the Barista
      </p>
      <h2 style={{ fontSize: 34, fontWeight: 700, marginBottom: 32, color: '#2C1A0E', lineHeight: 1.2 }}>
        Building platforms people<br />actually depend on.
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, fontSize: 15, lineHeight: 1.8, color: '#5C3D2E' }}>
        <p>
          I am a full-stack software engineer who takes features from requirements all the way through to
          production, working closely with product owners, designers, QA, and operations teams. Most
          recently I worked on a digital banking platform used by real credit union members every day.
        </p>
        <p>
          Outside of work I build my own projects, like Cardberry and Stray Cafe, and I am working through
          a C++ project to sharpen my systems-level programming knowledge. I am always looking for the next
          challenge that pushes me to think at a larger scale.
        </p>
      </div>

      <div style={{ display: 'flex', gap: 14, marginTop: 36, flexWrap: 'wrap' }}>
        <a
          href="https://github.com/mahhree"
          target="_blank"
          rel="noreferrer"
          onClick={() => onAddItem('GitHub', PRICES.github)}
          style={outlineBtn('#2C1A0E')}
        >
          GitHub · {fmt(PRICES.github)}
        </a>
        <a
          href="https://www.linkedin.com/in/marie-karibyan-3b7937214/"
          target="_blank"
          rel="noreferrer"
          onClick={() => onAddItem('LinkedIn', PRICES.linkedin)}
          style={outlineBtn('#0077B5')}
        >
          LinkedIn · {fmt(PRICES.linkedin)}
        </a>
        <a
          href="mailto:mariekaribyan@gmail.com"
          onClick={() => onAddItem('Email Me', PRICES.email)}
          style={outlineBtn('#9B7B5A')}
        >
          Email Me · {fmt(PRICES.email)}
        </a>
      </div>
    </section>
  );
};

export default Work;
