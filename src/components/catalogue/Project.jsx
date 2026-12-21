import { useState } from "react";
import { projects, sections } from "../../data/projects.js";
import { Link } from "../../lib/navigation.jsx";
import { useNavigation } from "../../lib/navigation-context.js";
import { ProjectImage } from "./Shared.jsx";
import CohortFigure from "./CohortFigure.jsx";
import VolleyFigure from "./VolleyFigure.jsx";
import Lightbox from "./Lightbox.jsx";

function FigureAnimation({ figure }) {
  if (!figure.animation) return null;
  return (
    <details className="recording animation-recording">
      <summary>{figure.animationLabel ?? "View original demonstration"}</summary>
      <img loading="lazy" src={figure.animation} alt={figure.alt} />
    </details>
  );
}

function FigureComparison({ project, comparison, onEnlarge }) {
  const [selected, setSelected] = useState(comparison.indices[0]);
  const figure = project.figures[selected];
  return (
    <figure className="project-inline figure-comparison" data-crop={comparison.crop}>
      <div className="figure-comparison__bar mono">
        <div role="group" aria-label={comparison.label}>
          {comparison.indices.map((index) => (
            <button
              key={index}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {project.figures[index].label}
            </button>
          ))}
        </div>
        <span aria-live="polite">{figure.readout}</span>
      </div>
      <button
        aria-label={`Enlarge figure ${selected + 1}, ${figure.label}`}
        onClick={() => onEnlarge(selected)}
      >
        <ProjectImage key={figure.src} project={project} figure={figure} loading="lazy" />
      </button>
      <figcaption>{comparison.caption}</figcaption>
    </figure>
  );
}

export default function Project({ project }) {
  const [viewer, setViewer] = useState(null);
  const { navigate } = useNavigation();
  const index = projects.findIndex((p) => p.slug === project.slug);
  const coverIndex = project.coverIndex ?? 0;
  const cover = project.figures[coverIndex];
  const paired = project.coverStrip?.length === 1;
  const back = () => {
    const s = window.history.state;
    navigate(s?.returnTo || "/work", { scroll: s?.returnScroll || 0 });
  };
  return (
    <main id="main" className="page project-page">
      <button className="text-button back-to-work" onClick={back}>
        Back to Work
      </button>
      <div className="project-title">
        <span className="mono">{project.id}</span>
        <h1 tabIndex="-1">{project.title}</h1>
      </div>
      <dl className="project-facts">
        <div>
          <dt>Project</dt>
          <dd>{project.id}</dd>
        </div>
        <div>
          <dt>Section</dt>
          <dd>{sections.find((s) => s.id === project.section).name}</dd>
        </div>
        <div>
          <dt>Year</dt>
          <dd>{project.year}</dd>
        </div>
        <div>
          <dt>Figures</dt>
          <dd>{project.figures.length}</dd>
        </div>
      </dl>
      <p className="project-context mono">{project.context}</p>
      <figure className="project-cover">
        {project.coverStrip ? (
          <div
            className="cover-strip"
            data-pair={paired || undefined}
            data-landscape={project.landscapeCover}
          >
            {[coverIndex, ...project.coverStrip].map((i) => (
              <button
                key={project.figures[i].src}
                aria-label={
                  i === coverIndex
                    ? "Enlarge cover image"
                    : `Enlarge ${project.figures[i].caption}`
                }
                onClick={() => setViewer(i)}
              >
                <ProjectImage project={project} figure={project.figures[i]} />
              </button>
            ))}
          </div>
        ) : cover.video ? (
          <video
            controls
            preload="none"
            poster={cover.src}
            aria-label={`${project.title} original recording`}
          >
            <source src={cover.video} type="video/mp4" />
          </video>
        ) : (
          <button
            aria-label="Enlarge cover image"
            onClick={() => setViewer(coverIndex)}
          >
            <ProjectImage project={project} figure={cover} />
          </button>
        )}
        <figcaption>
          {project.coverCaption ?? cover.caption}
          {cover.video && (
            <button
              className="text-button cover-still"
              aria-label="Enlarge cover image"
              onClick={() => setViewer(coverIndex)}
            >
              Enlarge still image
            </button>
          )}
        </figcaption>
      </figure>
      <FigureAnimation figure={cover} />
      <article className="project-reading">
        <p className="project-lead">{project.summary}</p>
        {project.blocks.map((block) => (
          <section key={block.title}>
            <h2>{block.title}</h2>
            {block.body.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
            {block.volleySrc && <VolleyFigure src={block.volleySrc} />}
            {block.cohorts && <CohortFigure cohorts={block.cohorts} />}
            {block.comparison && (
              <FigureComparison
                project={project}
                comparison={block.comparison}
                onEnlarge={setViewer}
              />
            )}
            {block.figureIndex != null && (
              <figure className="project-inline">
                <button
                  aria-label={`Enlarge figure ${block.figureIndex + 1} for ${block.title}`}
                  onClick={() => setViewer(block.figureIndex)}
                >
                  <ProjectImage
                    project={project}
                    figure={project.figures[block.figureIndex]}
                    loading="lazy"
                  />
                </button>
                <figcaption>
                  {project.figures[block.figureIndex].caption}
                  <FigureAnimation figure={project.figures[block.figureIndex]} />
                </figcaption>
              </figure>
            )}
          </section>
        ))}
        <div className="project-tools">
          <h2>Tools</h2>
          <p>{project.tech.join(" · ")}</p>
          <h2>Source & context</h2>
          <ul className="source-list">
            {project.sources.map((s) => (
              <li key={s.url}>
                {s.public ? (
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                ) : (
                  <span>
                    {s.label}{" "}
                    <span className="secondary">(currently private)</span>
                  </span>
                )}
              </li>
            ))}
            {project.downloads?.map(({ url, label }) => (
              <li key={url}>
                <a href={url} download>{label}</a>
              </li>
            ))}
          </ul>
          <p className="source-note">{project.yearNote}</p>
        </div>
      </article>
      <section className="figures" aria-labelledby="figures-title">
        <h2 id="figures-title">
          Figures{" "}
          <span className="mono secondary">{project.figures.length}</span>
        </h2>
        <div
          className="figure-grid"
          data-compact={project.coverStrip && !paired ? true : undefined}
          data-pair={paired || undefined}
        >
          {project.figures.map((f, i) => (
            <figure key={f.src} data-wide={f.wide}>
              <button
                aria-label={"Enlarge figure " + (i + 1)}
                onClick={() => setViewer(i)}
              >
                <ProjectImage project={project} figure={f} loading="lazy" />
              </button>
              <figcaption>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  {f.caption}
                  {i !== coverIndex && f.video && (
                    <>
                      {" "}
                      <a
                        href={f.video}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Play figure ${i + 1} recording`}
                      >
                        Play recording
                      </a>
                    </>
                  )}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <nav className="project-pagination" aria-label="Project navigation">
        <div>
          {index > 0 && (
            <>
              <span className="mono secondary">
                Previous · {projects[index - 1].id}
              </span>
              <Link href={"/work/" + projects[index - 1].slug}>
                {projects[index - 1].title}
              </Link>
            </>
          )}
        </div>
        <div className="project-pagination__middle">
          <span className="mono">
            Project {index + 1} of {projects.length}
          </span>
          <button className="text-button" onClick={back}>
            Back to Work
          </button>
        </div>
        <div>
          {index < projects.length - 1 && (
            <>
              <span className="mono secondary">
                Next · {projects[index + 1].id}
              </span>
              <Link href={"/work/" + projects[index + 1].slug}>
                {projects[index + 1].title}
              </Link>
            </>
          )}
        </div>
      </nav>
      {viewer !== null && (
        <Lightbox
          project={project}
          index={viewer}
          setIndex={setViewer}
          onClose={() => setViewer(null)}
        />
      )}
    </main>
  );
}
