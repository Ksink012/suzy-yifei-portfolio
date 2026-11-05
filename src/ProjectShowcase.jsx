import { useEffect, useState } from "react";
import "./project-showcase.css";
import TMobileStory from "./TMobileStory";
export { tmobileProject } from "./tmobile-case";

function Artwork({ project, index, lang, onProject }) {
  const zh = lang === "zh";
  const composition =
    project.id === "alphabet"
      ? "print-pair"
      : project.id === "silken"
        ? "book-spread"
        : "single-art";
  return (
    <article className={`artwork artwork-${project.id}`}>
      <button
        className={`artwork-media ${composition}`}
        onClick={() => onProject(project)}
        aria-label={`${zh ? "查看" : "View"} ${project.name}`}
      >
        <img
          src={project.id === "silken" ? project.images[2] : project.images[0]}
          alt={project.name}
          loading="lazy"
        />
        {project.id === "alphabet" && (
          <img
            src={project.images[1]}
            alt={zh ? "Alphabet 蓝色封面" : "Alphabet blue cover"}
            loading="lazy"
          />
        )}
        {project.id === "silken" && (
          <img
            src={project.images[0]}
            alt={zh ? "Silken Fetters 封面" : "Silken Fetters cover"}
            loading="lazy"
          />
        )}
        <span className="artwork-open" aria-hidden="true">
          ↗
        </span>
      </button>
      <div className="artwork-caption">
        <span className="work-number">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h3>
            <button onClick={() => onProject(project)}>{project.name}</button>
          </h3>
          <p>{zh ? project.zh : project.category}</p>
          {["alphabet", "keyboard", "silken"].includes(project.id) && (
            <button
              className="artwork-interaction"
              onClick={() => onProject(project)}
            >
              {project.id === "keyboard"
                ? zh
                  ? "移动取景框"
                  : "Inspect the photograph"
                : project.id === "silken"
                  ? zh
                    ? "展开书页"
                    : "Unfold the pages"
                  : zh
                    ? "翻阅书页"
                    : "Browse the book"}{" "}
              ↗
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectShowcase({
  lang,
  technical,
  visual,
  onProject,
}) {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const navigate = () => {
      if (
        ["#work", "#visual-archive", "#experiment-title"].includes(
          window.location.hash,
        )
      ) {
        setFilter("all");
        requestAnimationFrame(() =>
          document
            .getElementById(window.location.hash.slice(1))
            ?.scrollIntoView({ behavior: "smooth", block: "start" }),
        );
      }
    };
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useEffect(() => {
    if (
      filter !== "all" ||
      !["#work", "#visual-archive", "#experiment-title"].includes(
        window.location.hash,
      )
    )
      return;
    const frame = requestAnimationFrame(() =>
      document
        .getElementById(window.location.hash.slice(1))
        ?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [filter]);
  const zh = lang === "zh";
  const text = (en, cn) => (zh ? cn : en);
  const selected = [visual[0], visual[1], visual[2]];
  const designs = expanded || filter === "design" ? visual : selected;
  return (
    <>
      <section className="identity" aria-labelledby="hero-heading">
        <h1 id="hero-heading">Suzy Yifei Liu</h1>
        <div className="identity-bottom">
          <p className="identity-practice">
            UI/UX.
            <br />
            {text("Visual design.", "视觉设计。 ")}
            <br />
            {text("Creative technology.", "创意技术。")}
          </p>
          <p className="identity-description">
            {text(
              "I design user flows, interfaces, and visual stories, and build tools to explore how they work.",
              "我设计用户流程、界面与视觉叙事，也用代码制作工具，探索它们如何真正运作。",
            )}
          </p>
          <a className="identity-jump" href="#work">
            {text("Selected work", "精选作品")}
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <section id="work" className="project-showcase">
        <div className="showcase-header">
          <div className="section-index">
            <h2>{text("Selected work", "精选作品")}</h2>
          </div>
          <div className="filters" aria-label={text("Filter work", "作品分类")}>
            {[
              ["all", "All work", "全部"],
              ["code", "Projects", "项目案例"],
              ["design", "Visual archive", "视觉作品"],
            ].map(([key, en, cn]) => (
              <button
                key={key}
                className={filter === key ? "selected" : ""}
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {text(en, cn)}
              </button>
            ))}
          </div>
        </div>
        {filter !== "design" && (
          <TMobileStory lang={lang} onProject={onProject} />
        )}
        {filter !== "code" && (
          <section
            className="visual-archive editorial-archive"
            id="visual-archive"
            aria-labelledby="archive-title"
          >
            <div className="editorial-heading">
              <div>
                <p className="eyebrow">
                  {text("VISUAL COMMUNICATION", "视觉传达")}
                </p>
                <h2 id="archive-title">
                  {text("On paper.", "纸上，")}
                  <br />
                  <span>{text("In pictures.", "图像中。")}</span>
                </h2>
              </div>
              <p>
                {text(
                  "Books, photographic studies, and experiments with type. A selection from my visual practice.",
                  "书籍、摄影与字体实验，来自我的视觉设计创作。",
                )}
              </p>
            </div>
            <div
              className={`artwork-grid ${expanded || filter === "design" ? "artwork-grid-expanded" : ""}`}
            >
              {designs.map((p, i) => (
                <Artwork
                  project={p}
                  index={i}
                  lang={lang}
                  onProject={onProject}
                  key={p.id}
                />
              ))}
            </div>
            {filter === "all" && (
              <button
                className="archive-expand"
                aria-expanded={expanded}
                onClick={() => setExpanded(!expanded)}
              >
                <span>
                  {expanded
                    ? text("Back to selected works", "收起为精选作品")
                    : text(
                        `Explore all ${visual.length} works`,
                        `查看全部 ${visual.length} 件作品`,
                      )}
                </span>
                <span aria-hidden="true">{expanded ? "−" : "+"}</span>
              </button>
            )}
          </section>
        )}
        {filter !== "design" && (
          <section
            className="experiment-index"
            aria-labelledby="experiment-title"
          >
            <div className="experiment-heading">
              <div className="section-index">
                <h2 id="experiment-title">
                  {text("Built in code", "用代码实现")}
                </h2>
              </div>
              <p>
                {text(
                  "Small tools and ongoing explorations.",
                  "一些小工具与持续进行的探索。",
                )}
              </p>
            </div>
            <div>
              {technical.map((p, i) => (
                <article className="experiment-row" key={p.id}>
                  <span className="work-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="experiment-name">
                    <h3>
                      <button onClick={() => onProject(p)}>{p.name}</button>
                    </h3>
                    <p>{zh ? p.zh : p.category}</p>
                  </div>
                  <div className="experiment-description">
                    <p>{zh ? p.cn : p.desc}</p>
                    <span>{p.stack.join(" / ")}</span>
                  </div>
                  <button
                    className="experiment-open"
                    onClick={() => onProject(p)}
                    aria-label={`${text("View project", "查看项目")} ${p.name}`}
                  >
                    ↗
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}
      </section>
    </>
  );
}
