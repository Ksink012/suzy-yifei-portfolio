import { useState } from "react";
import "./project-showcase.css";

export const tmobileProject = {
  id: "tmobile",
  name: "T-Mobile Ad Platform",
  category: "Student collaboration · UI/UX & user flows",
  zh: "学生团队合作项目 · UI/UX 与用户流程",
  desc: "A student-team project in collaboration with T-Mobile, exploring the experience of creating, managing, and bidding on advertisements.",
  cn: "学生团队与 T-Mobile 的合作项目，探索广告创建、管理与竞价的完整使用体验。",
  images: ["/work/tmobile/generator.webp"],
  url: "https://github.com/YifeiL1122/TADTBD",
  sources: [
    { label: "Ad platform", url: "https://github.com/YifeiL1122/TADTBD" },
    {
      label: "Bidding simulation",
      url: "https://github.com/YifeiL1122/TADRANKING",
    },
  ],
  facts: [
    {
      label: "My role",
      zhLabel: "我的职责",
      value: "UI/UX design & user-flow mapping",
      zhValue: "UI/UX 设计与用户流程梳理",
    },
    {
      label: "Context",
      zhLabel: "项目背景",
      value: "Student-team collaboration with T-Mobile",
      zhValue: "学生团队与 T-Mobile 的合作项目",
    },
  ],
  caseStudy: [
    {
      heading: "The project",
      zhHeading: "项目概览",
      body: "The project explores an advertising workflow across creative tools, ad management, and campaign bidding. The available prototypes include a web-based ad generator and management interface, alongside campaign and auction dashboards.",
      zhBody:
        "项目围绕广告创意制作、广告管理和投放竞价展开。现有原型包括网页端广告生成与管理界面，以及广告计划和竞价模拟看板。",
    },
    {
      heading: "My contribution",
      zhHeading: "我的贡献",
      body: "Within the student team, I was responsible for UI/UX design and organizing the user flows: shaping how people move through the experience and how those flows translate into interfaces.",
      zhBody:
        "我在学生团队中负责 UI/UX 设计与用户流程梳理，关注用户如何完成任务，以及这些流程如何落实为清晰的界面。",
    },
    {
      heading: "The prototype experience",
      zhHeading: "原型中的使用体验",
      body: "The ad generator supports template selection, logo upload, editable copy, and a live preview. The wider platform includes advertisement management and a bidding workflow with location and scheduling controls. A separate dashboard explores campaign generation and auction ranking.",
      zhBody:
        "广告生成器支持选择模板、上传 Logo、编辑文案并实时预览。平台还包括广告管理，以及包含位置和时段选择的竞价流程；另一组看板用于探索广告计划生成与竞价排序。",
    },
    {
      heading: "Design and implementation",
      zhHeading: "设计与实现",
      body: "This case focuses on my UI/UX design and user-flow work. The linked repositories show the team's web-platform implementation and the campaign-bidding simulation.",
      zhBody:
        "这个案例聚焦我在团队项目中的 UI/UX 与用户流程工作。下方仓库用于展示团队项目的实现背景。",
    },
  ],
};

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
                      "Ad creation & campaign experience",
                      "广告创作与投放体验",
                    )}
                  </span>
                </h3>
                <p>
                  {text(
                    "Making the path from an advertising idea to campaign setup easier to understand and use.",
                    "围绕广告创意到投放设置，梳理更清晰、易用的操作体验。",
                  )}
                </p>
                <dl className="project-facts">
                  {tmobileProject.facts.map((f) => (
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
                  src="/work/tmobile/generator.webp"
                  alt={text(
                    "T-Mobile Ad Generator prototype, captured from the original project",
                    "T-Mobile 广告生成原型的真实界面截图",
                  )}
                  fetchPriority="high"
                />
                <span className="screen-caption">
                  {text(
                    "Ad generator / Working prototype",
                    "广告生成器 / 项目原型",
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
