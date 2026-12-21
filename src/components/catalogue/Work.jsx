import { workGroups, workLinks, workSection } from "../../lib/catalogue.js";
import { Link } from "../../lib/navigation.jsx";
import { useNavigation } from "../../lib/navigation-context.js";
import ProjectIndex from "./ProjectIndex.jsx";

export default function Work() {
  const { url } = useNavigation();
  const current = workSection(url);

  return (
    <main id="main" className="page work-page">
      <div className="work-heading">
        <h1 tabIndex="-1">Work</h1>
        <nav className="work-sections" aria-label="Project sections">
          {workLinks.map(({ id, href, shortName, projects }) => (
            <Link
              key={id}
              href={href}
              aria-current={current.id === id ? "page" : undefined}
            >
              {shortName} <span>({projects.length})</span>
            </Link>
          ))}
        </nav>
      </div>
      <ProjectIndex
        key={current.id}
        groups={current.id === "all" ? workGroups : [current]}
        label="Project catalogue"
      />
      <p className="archive-note">
        Years reflect the original project date when known, otherwise the
        repository date.
      </p>
    </main>
  );
}
