import { experience, PRICES, fmt } from '../constants/data';

const Experience = ({ addedProjects, onAddProject }) => {
  return (
    <section id="experience" style={{ padding: '48px 48px 40px', borderTop: '1px solid #E0D4C3', maxWidth: 1000, margin: '0 auto' }}>
      <p style={{ fontSize: 11, letterSpacing: 3, color: '#9B7B5A', textTransform: 'uppercase', textAlign: 'center', marginBottom: 6 }}>
        House Specials
      </p>
      <h2 style={{ fontSize: 28, fontWeight: 700, textAlign: 'center', marginBottom: 32, color: '#2C1A0E' }}>
        Work Experience
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {experience.map((job) => (
          <article key={job.company} className="job-card" style={{ background: '#FDF8F2', border: '1px solid #E0D4C3', borderRadius: 20, padding: '28px 32px' }}>
            <header className="job-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, paddingBottom: 16, borderBottom: '1px dashed #D4C4B0' }}>
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: '#2C1A0E' }}>{job.company}</h3>
                <p style={{ fontSize: 14, color: '#5C3D2E', marginTop: 2 }}>{job.role}</p>
              </div>
              <p style={{ fontSize: 13, fontWeight: 700, color: '#7A5C3E', whiteSpace: 'nowrap' }}>{job.dates}</p>
            </header>

            {job.items.map((item) => {
              const added = addedProjects.includes(item.title);
              return (
                <div key={item.title} className="job-item" style={{ display: 'flex', alignItems: 'center', gap: 20, paddingTop: 20 }}>
                  <div style={{ width: 60, height: 60, borderRadius: '50%', background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <img src={item.img} alt="" style={{ width: 36, height: 36, objectFit: 'contain' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: 15, fontWeight: 700, color: '#2C1A0E' }}>{item.title}</h4>
                    <p style={{ fontSize: 12, color: '#7A5C3E', margin: '2px 0 6px' }}>{item.subtitle}</p>
                    <p style={{ fontSize: 14, lineHeight: 1.6, color: '#5C3D2E' }}>{item.desc}</p>
                  </div>
                  <button
                    onClick={() => onAddProject(item.title)}
                    aria-label={added ? `${item.title} added to order` : `Add ${item.title} to order, ${fmt(PRICES.project)}`}
                    style={{
                      background: added ? '#9B7B5A' : '#2C1A0E',
                      color: '#F5EFE6',
                      border: 'none',
                      borderRadius: 30,
                      padding: '9px 16px',
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: added ? 'default' : 'pointer',
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                      transition: 'background 0.2s',
                    }}
                  >
                    {added ? '✓ Added' : `Add · ${fmt(PRICES.project)}`}
                  </button>
                </div>
              );
            })}
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
