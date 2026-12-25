const skillGroups = [
  { title: "Hardware & electronics", skills: ["FPGA / VHDL", "Embedded C", "STM32", "Digital & analog circuits", "KiCad", "Quartus Prime", "Vivado", "SPICE"] },
  { title: "Software & tools", skills: ["Python", "C / C++", "Java", "C#", "Linux", "Git / GitHub", "React", "TypeScript", "Next.js", "GDScript"] },
  { title: "Collaboration", skills: ["Technical communication", "Teamwork", "Leadership", "Problem solving", "Agile development", "Project organization"] },
];

const certifications = [
  "Cisco Certified Technician – Cybersecurity",
  "IT Specialist – Cybersecurity (Certiport)",
  "Google Cybersecurity Professional Certificate",
  "Kali Linux Certification (Board Infinity)",
];

export function MarqueeFull() {
  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-title">
      <div className="shell section-block">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="accent-dot" /> 02 / Toolkit</p><h2 id="skills-title">Skills &amp; certifications</h2></div>
          <p>Tools I use across coursework, personal projects, and team development.</p>
        </div>
        <div className="skill-grid">{skillGroups.map(group => (
          <div className="skill-card" key={group.title}>
            <h3>{group.title}</h3><ul className="tags">{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
          </div>
        ))}</div>
        <div className="certifications"><h3>Certifications</h3><ul>{certifications.map(cert => <li key={cert}><span aria-hidden="true">✓</span>{cert}</li>)}</ul></div>
      </div>
    </section>
  );
}
