import { Link } from "../../lib/navigation.jsx";

export default function About() {
  return (
    <main id="main" className="page about-page">
      <div className="about-layout">
        <img className="portrait" src="/ianku/Ian_KU_hs.jpg" alt="Ian Ku" />
        <div className="about-content">
          <h1 tabIndex="-1">Ian Ku</h1>
          <p className="about-role">Founding engineer · San Francisco</p>
          <p>
            I’m a founding engineer at Archiboost AI, where I build software
            for document review. I wrote our multi-agent runtime in TypeScript so agents
            can share context, call tools and resume from checkpoints. I also
            led the design of the retrieval pipeline they use to find evidence
            across a library of documents.
          </p>
          <p>
            I studied computer engineering at UC Irvine, where I worked on
            cardiac MRI segmentation at KLAB and built a{" "}
            <Link href="/work/tissue-cohort-discovery">tissue repository app</Link>{" "}
            for Alzheimer’s researchers at UCI MIND. I later worked on thermal
            modeling for metal 3D printing at Ulendo Technologies.
          </p>
          <p>
            I’m interested in how people check a model’s work. In{" "}
            <Link href="/work/manual-segmentation">PySeg</Link>, that meant
            letting a researcher move a point on the outline of a ventricle.
            At Archiboost, it means letting a reader trace a claim back to its
            source.
          </p>
          <section className="about-section">
            <h2>Education</h2>
            <dl className="about-list">
              <div>
                <dt>2021–2023</dt>
                <dd>
                  <strong>University of California, Irvine</strong>
                  <span>B.S. Computer Engineering</span>
                </dd>
              </div>
            </dl>
          </section>
          <section className="about-section">
            <h2>Selected experience</h2>
            <dl className="about-list">
              <div>
                <dt>2025–present</dt>
                <dd>
                  <strong>Archiboost AI</strong>
                  <span>Founding engineer</span>
                </dd>
              </div>
              <div>
                <dt>2025</dt>
                <dd>
                  <strong>Inflow</strong>
                  <span>Founder & founding engineer</span>
                </dd>
              </div>
              <div>
                <dt>2024–2025</dt>
                <dd>
                  <strong>Ulendo Technologies</strong>
                  <span>Software engineer</span>
                </dd>
              </div>
              <div>
                <dt>2022–2024</dt>
                <dd>
                  <strong>UCI MIND</strong>
                  <span>Software programmer</span>
                </dd>
              </div>
              <div>
                <dt>2023</dt>
                <dd>
                  <strong>Ansys</strong>
                  <span>Software developer — meshing intern</span>
                </dd>
              </div>
              <div>
                <dt>2022–2023</dt>
                <dd>
                  <strong>Kheradvar Research Group</strong>
                  <span>Full stack developer researcher</span>
                </dd>
              </div>
            </dl>
          </section>
          <section className="about-section">
            <h2>Links</h2>
            <dl className="about-list contact-links">
              <div>
                <dt>CV / résumé</dt>
                <dd>
                  <a href="/ianku/resume.pdf" target="_blank" rel="noreferrer">
                    Download PDF
                  </a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:iankuyisien@gmail.com">
                    iankuyisien@gmail.com
                  </a>
                </dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a
                    href="https://github.com/iankuys"
                    target="_blank"
                    rel="noreferrer"
                  >
                    github.com/iankuys
                  </a>
                </dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd>
                  <a
                    href="https://linkedin.com/in/ian-ku-yi-sien/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    ian-ku-yi-sien
                  </a>
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </main>
  );
}
