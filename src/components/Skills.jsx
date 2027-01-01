import { skillGroups, PRICES, SKILL_COLORS, fmt } from '../constants/data';

const Skills = ({ activeSkills, onToggleSkill }) => {
  return (
    <section id="skills" style={{ padding: '48px 48px 40px', borderTop: '1px solid #E0D4C3', textAlign: 'center' }}>
      <p style={{ fontSize: 11, letterSpacing: 3, color: '#9B7B5A', textTransform: 'uppercase', marginBottom: 6 }}>
        Customize Your Order
      </p>
      <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6, color: '#2C1A0E' }}>
        Skill Add-Ons
      </h2>
      <p style={{ fontSize: 13, color: '#9B7B5A', marginBottom: 28 }}>
        Toggle the add-ons that matter to you. Each adds {fmt(PRICES.skill)} to your tab.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 1000, margin: '0 auto' }}>
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#5C3D2E', marginBottom: 10 }}>
              {group.title}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
              {group.skills.map((skill, i) => {
                const active = activeSkills.includes(skill.name);
                return (
                  <button
                    key={skill.name}
                    onClick={() => onToggleSkill(skill.name)}
                    aria-pressed={active}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      background: active ? '#2C1A0E' : '#EDE0D0',
                      color: active ? '#F5EFE6' : '#2C1A0E',
                      border: active ? '2px solid #9B7B5A' : '2px solid transparent',
                      borderRadius: 40,
                      padding: '5px 14px 5px 6px',
                      cursor: 'pointer',
                      fontSize: 13,
                      fontWeight: 600,
                      transition: 'all 0.2s',
                    }}
                  >
                    <div style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: SKILL_COLORS[i % SKILL_COLORS.length],
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <img src={skill.img} alt="" style={{ width: 20, height: 20, objectFit: 'contain' }} />
                    </div>
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
