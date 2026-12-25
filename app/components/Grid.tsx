import Image from "next/image";

type Project = {
  title: string;
  category: string;
  status?: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
  link: string;
  linkLabel: string;
  schematic?: boolean;
};

const engineering: Project[] = [
  {
    title: "FPGA State-Controlled Motor",
    category: "Digital hardware",
    status: "Hardware tested",
    description: "Designed a state-based PWM motor controller in hardware description logic. Verified functionality with waveform simulations and on the physical FPGA board.",
    tags: ["VHDL", "Quartus Prime", "PWM"],
    image: "/altera_max.jpg",
    alt: "Altera MAX 10 FPGA development board",
    link: "https://github.com/joelmathew27",
    linkLabel: "GitHub profile",
  },
  {
    title: "ESP32 Audio Playback Device",
    category: "Embedded systems",
    status: "In progress",
    description: "Prototyped I²S audio flow using a Raspberry Pi and drafted component connections and signal flow in KiCad. The ESP32 device is still in development.",
    tags: ["ESP32", "I²S", "KiCad"],
    image: "/esp32_note.png",
    alt: "ESP32 schematic draft",
    link: "https://github.com/joelmathew27",
    linkLabel: "GitHub profile",
    schematic: true,
  },
  {
    title: "STM32 Secure Note-taking Device",
    category: "Embedded security",
    status: "In progress",
    description: "Designing a portable offline notebook for secure storage, with chorded-key input and embedded firmware. The device is still in development.",
    tags: ["STM32", "Embedded C", "KiCad"],
    image: "/stm32.png",
    alt: "STM32 microcontroller schematic draft",
    link: "https://github.com/joelmathew27",
    linkLabel: "GitHub profile",
    schematic: true,
  },
];

const creative: Project[] = [
  {
    title: "Dime",
    category: "TAMUhack 2025",
    description: "A team-built app for college students to track and manage their finances.",
    tags: ["App development", "Hackathon"],
    image: "/dimeSS.png", alt: "Dime student finance app interface",
    link: "https://github.com/joelmathew27/project_dime", linkLabel: "View repository",
  },
  {
    title: "Portfolio website",
    category: "Web development",
    description: "Built this portfolio to showcase my work and learn modern web development.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/websiteDev.png", alt: "Source code from the portfolio website",
    link: "https://github.com/joelmathew27/joelmathew27.github.io", linkLabel: "View repository",
  },
  {
    title: "Data Structures & Algorithms",
    category: "Programming practice",
    description: "Implementing data structures and algorithms in Java and C++.",
    tags: ["Java", "C++", "Algorithms"],
    image: "/dataStructuresGithub.png", alt: "Data structures repository source code",
    link: "https://github.com/joelmathew27/dataStructures", linkLabel: "View repository",
  },
  {
    title: "Blind Faith",
    category: "Chillennium 2025",
    description: "A game created with a team during Chillennium 2025, combining programming and creative design.",
    tags: ["Godot", "Game jam"],
    image: "/blindFaithTitle.png", alt: "Illustration from Blind Faith",
    link: "https://fish-food-studios.itch.io/blind-faith", linkLabel: "View game",
  },
  {
    title: "Project Ember",
    category: "Game development",
    status: "In progress",
    description: "A Godot passion project exploring modular design, music production, and project management.",
    tags: ["Godot", "GDScript", "Game design"],
    image: "/emberPreview.png", alt: "Sketch exploring inheritance and composition for Project Ember",
    link: "https://github.com/joelmathew27/project_ember", linkLabel: "View repository",
  },
  {
    title: "Jungle King",
    category: "Chillennium 2024",
    description: "A game built with a team during the 2024 Chillennium game jam.",
    tags: ["Godot", "Game jam"],
    image: "/jungleKingGodot.png", alt: "Game code in the Godot editor",
    link: "https://fish-food-studios.itch.io/jungle-king", linkLabel: "View game",
  },
];

function Card({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className={`project-image${project.schematic ? " schematic" : ""}`}>
        <Image src={project.image} alt={project.alt} width={600} height={340} />
      </div>
      <div className="project-content">
        <div className="project-meta">
          <span>{project.category}</span>
          {project.status && <span className={`status${project.status === "In progress" ? " progress" : ""}`}>{project.status}</span>}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <a className="text-link project-link" href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`${project.linkLabel} for ${project.title}`}>{project.linkLabel} <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  );
}

export function ProjectsBentoGrid() {
  return (
    <section id="projects" className="shell section-block" aria-labelledby="projects-title">
      <div className="section-heading">
        <div><p className="eyebrow"><span className="accent-dot" /> 01 / Projects</p><h2 id="projects-title">Selected work</h2></div>
        <p>A collection of hardware, software, and creative projects, from working prototypes to ongoing experiments.</p>
      </div>
      <h3 className="group-heading"><span>01.1</span> Electronics &amp; embedded systems</h3>
      <div className="project-grid engineering-grid">{engineering.map(project => <Card key={project.title} project={project} />)}</div>
      <h3 className="group-heading secondary-heading"><span>01.2</span> Software &amp; creative work</h3>
      <div className="project-grid">{creative.map(project => <Card key={project.title} project={project} />)}</div>
    </section>
  );
}
