import { useState } from "react";
import "./project-showcase.css";

import { tmobileProject } from "./tmobile-case";
export { tmobileProject } from "./tmobile-case";

export default function ProjectShowcase({
  lang,
  technical,
  visual,
  onProject,
}) {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const zh = lang === "zh";
  const text = (en, cn) => (zh ? cn : en);
  const designs = expanded || filter === "design" ? visual : visual.slice(0, 4);
  return (
    <>
      <section className="project-intro" aria-labelledby="hero-heading">
        <p className="eyebrow">SUZY YIFEI LIU / DESIGN & TECHNOLOGY</p>
        <h1 id="hero-heading">
          {text(
            "From user flows to working experiences.",
            "从用户流程，到可以使用的体验。",
          )}
        </h1>
        <p>
          {text(
            "Selected projects in UI/UX, interaction, and creative technology.",
            "UI/UX、交互与创意技术项目选集。",
          )}
        </p>
      </section>
      <section id="work" className="project-showcase">
        <div className="showcase-header">
          <h2>{text("Selected projects", "精选项目")}</h2>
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
          <>
            <article className="featured-project">
              <div className="featured-copy">
                <p className="eyebrow">
                  {text("In collaboration with T-Mobile", "与 T-Mobile 合作")}
                </p>
                <h3>
                  T-Mobile
                  <span>
                    {text(
                      "Local advertising on 5G gateways",
                      "5G 网关上的本地广告体验",
                    )}
                  </span>
                </h3>
                <p>
                  {text(
                    "Connecting merchant creation, campaign bidding, and customer offers in one advertising journey.",
                    "串联商家创作、投放竞价与消费者优惠，梳理完整的广告服务体验。",
                  )}
                </p>
                <dl className="project-facts">
                  {tmobileProject.facts.slice(0, 2).map((f) => (
                    <div key={f.label}>
                      <dt>{zh ? f.zhLabel : f.label}</dt>
                      <dd>{zh ? f.zhValue : f.value}</dd>
                    </div>
                  ))}
                </dl>
                <button
                  className="project-action"
                  onClick={() => onProject(tmobileProject)}
                >
                  {text("Explore the project", "查看项目案例")}
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
              <button
                className="featured-screen"
                onClick={() => onProject(tmobileProject)}
                aria-label={text("Open T-Mobile project", "打开 T-Mobile 项目")}
              >
                <img
                  src="/work/tmobile/bidding.webp"
                  alt={text(
                    "Campaign setup in the final integrated T-Ads prototype",
                    "最终集成 T-Ads 原型的广告计划设置界面",
                  )}
                  fetchPriority="high"
                />
                <span className="screen-caption">
                  {text(
                    "Campaign setup / Integrated prototype",
                    "广告计划设置 / 集成原型",
                  )}
                </span>
              </button>
            </article>
            <div className="project-list-label">
              <h3>{text("More projects", "更多项目")}</h3>
              <p>
                {text(
                  "Tools and experiences built around everyday tasks.",
                  "围绕具体使用需求展开的工具与体验。",
                )}
              </p>
            </div>
            <div className="selected-project-grid">
              {technical.map((p) => (
                <article className="selected-project" key={p.id}>
                  <div className="selected-project-top">
                    <p className="eyebrow">{zh ? p.zh : p.category}</p>
                    <span aria-hidden="true">{p.symbol}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p>{zh ? p.cn : p.desc}</p>
                  <div className="project-tech">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <button className="text-link" onClick={() => onProject(p)}>
                    {text("View project", "查看项目")}
                    <span aria-hidden="true">↗</span>
                  </button>
                </article>
              ))}
            </div>
          </>
        )}
        {filter !== "code" && (
          <section className="visual-archive" aria-labelledby="archive-title">
            <div className="archive-header">
              <div>
                <p className="eyebrow">
                  {text("Visual archive", "视觉作品档案")}
                </p>
                <h2 id="archive-title">
                  {text("Type, image & material.", "字体、图像与材料。")}
                </h2>
              </div>
              <p>
                {text(
                  "Earlier explorations in visual communication, books, and photography.",
                  "视觉传达、书籍与摄影创作。",
                )}
              </p>
            </div>
            <div className="archive-grid">
              {designs.map((p) => (
                <article key={p.id}>
                  <button
                    className={`archive-image archive-${p.id}`}
                    onClick={() => onProject(p)}
                    aria-label={`${text("View", "查看")} ${p.name}`}
                  >
                    <img src={p.images[0]} alt={p.name} loading="lazy" />
                  </button>
                  <p>{zh ? p.zh : p.category}</p>
                  <h3>
                    <button onClick={() => onProject(p)}>{p.name}</button>
                  </h3>
                </article>
              ))}
            </div>
            {filter === "all" && (
              <button
                className="archive-toggle text-link"
                aria-expanded={expanded}
                onClick={() => setExpanded(!expanded)}
              >
                {expanded
                  ? text("Show selected works", "收起为精选作品")
                  : text("Explore the visual archive", "展开视觉作品档案")}
                <span aria-hidden="true">{expanded ? "−" : "+"}</span>
              </button>
            )}
          </section>
        )}
      </section>
    </>
  );
}
