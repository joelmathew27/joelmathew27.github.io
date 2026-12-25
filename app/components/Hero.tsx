import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span className="accent-dot" /> Texas A&amp;M University / Engineering</p>
          <h1>Joel Mathew<span className="hero-period">.</span></h1>
          <p className="hero-role">Student <span>/</span> Engineer <span>/</span> Creator</p>
          <p className="hero-intro">I study electronics systems engineering technology at Texas A&amp;M, with interests in embedded systems, digital and analog electronics, cybersecurity, and software development.</p>
          <div className="hero-actions">
            <a className="button primary" href="/jmathew_site-resume.pdf" target="_blank" rel="noopener noreferrer">Download résumé <span aria-hidden="true">↗</span></a>
            <a className="button secondary" href="#projects">Explore projects <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/joelmathew27" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/joelmathew27/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="mailto:jmathew27.career@gmail.com">Email ↗</a>
          </div>
        </div>
        <figure className="hero-art">
          <div className="art-top" aria-hidden="true"><span><i /><i /><i /></span><span>JM / WORKSPACE</span></div>
          <Image src="/room1.png" alt="Pixel art of a personal workspace with computers, books, and a guitar" width={640} height={640} priority className="room-art" />
          <figcaption><span>Engineering &amp; creativity</span><span aria-hidden="true">Fig. 01</span></figcaption>
        </figure>
      </div>
      <div className="shell focus-strip">
        <span className="eyebrow">Technical interests</span>
        <ul><li>Embedded systems</li><li>FPGA &amp; VHDL</li><li>Electronics design</li><li>Cybersecurity</li></ul>
      </div>
    </section>
  );
}
