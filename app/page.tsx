import Hero from "./components/Hero";
import { ProjectsBentoGrid } from "./components/Grid";
import { MarqueeFull } from "@/components/scrolling_cards";

const resume = "/jmathew_site-resume.pdf";
const email = "mailto:jmathew27.career@gmail.com";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#top" aria-label="Joel Mathew, home">
            <span className="monogram" aria-hidden="true">JM<span>.</span></span>
            <span className="brand-name">Joel Mathew</span>
          </a>
          <nav aria-label="Main navigation" className="site-nav">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
            <a className="nav-resume" href={resume} target="_blank" rel="noopener noreferrer">Résumé <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>
      <main id="main">
        <Hero />
        <ProjectsBentoGrid />
        <MarqueeFull />
      </main>
      <footer id="contact" className="site-footer">
        <div className="shell footer-inner">
          <div>
            <p className="eyebrow"><span className="accent-dot" /> 03 / Contact</p>
            <h2>Let’s connect.</h2>
            <p>Thanks for visiting! I’d love to talk engineering, technology, or creative projects.</p>
          </div>
          <div className="footer-links">
            <a className="button primary" href={email}>Email me <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="https://www.linkedin.com/in/joelmathew27/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="https://github.com/joelmathew27" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a className="text-link" href={resume} target="_blank" rel="noopener noreferrer">Résumé (PDF) <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="shell footer-bottom"><span>© Joel Mathew</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </>
  );
}
