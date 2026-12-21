import { projects, sections } from "../data/projects.js";

export const workGroups = sections.map(({ id, slug, name, shortName }) => ({
  id,
  slug,
  title: name,
  shortName,
  href: "/work?section=" + slug,
  projects: projects.filter((project) => project.section === id),
}));
const all = { id: "all", shortName: "All", href: "/work", projects };
export const workLinks = [all, ...workGroups];

export function workSection(url) {
  const slug = new URLSearchParams(url.split("?")[1]).get("section");
  return workGroups.find((group) => group.slug === slug) ?? all;
}

export function thumbnailFor(project) {
  const figure = project.figures[project.thumbnailIndex ?? 0];
  return figure.thumbnailSrc ? { ...figure, src: figure.thumbnailSrc } : figure;
}

export function parseRoute(path) {
  const clean = path.replace(/\/+$/, "") || "/";
  if (clean === "/") return { page: "home" };
  if (clean === "/work") return { page: "work" };
  if (clean === "/about") return { page: "about" };
  if (clean.startsWith("/work/")) {
    let slug;
    try {
      slug = decodeURIComponent(clean.slice(6));
    } catch {
      return { page: "not-found" };
    }
    const project = projects.find((p) => p.slug === slug);
    if (project) return { page: "project", project };
  }
  return { page: "not-found" };
}
export function selectProjects(list, seed, count = 6) {
  let s = (Number(seed) || 1) >>> 0;
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result.slice(0, Math.max(0, count));
}
