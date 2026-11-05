import { useEffect, useRef, useState } from "react";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "./portfolio.css";
import PixelEntrance from "./PixelEntrance.jsx";
import ProjectShowcase from "./ProjectShowcase.jsx";
import "./editorial.css";
import "./portfolio-interactions.css";
import VisualExperience from "./VisualExperience";
import TMobileProcess from "./TMobileProcess";

const imgs = (name, n, start = 0) =>
  Array.from({ length: n }, (_, i) => `/work/${name}-${i + start}.webp`);
const visual = [
  [
    "alphabet",
    "Alphabet",
    "Typography · Book design",
    "字体 · 书籍设计",
    6,
    "An exploration of letterforms, the alphabet, and the possibilities of the printed page.",
    "探索字形、字母与印刷页面的视觉可能性。",
    "Typography.html",
  ],
  [
    "keyboard",
    "Keyboard",
    "Photography · Object studies",
    "摄影 · 物件研究",
    5,
    "A closer look at a familiar object through photographic details, contrast, and composition.",
    "通过摄影细节、对比和构图，重新观察熟悉的键盘。",
    "index.html",
  ],
  [
    "silken",
    "Silken Fetters",
    "Editorial · Typography",
    "编辑设计 · 字体",
    4,
    "An editorial study bringing photographic texture and typographic composition into conversation.",
    "在摄影纹理与文字编排之间建立联系的编辑设计练习。",
    "Spider.html",
  ],
  [
    "dice",
    "Dice",
    "Visual exploration · 3D",
    "视觉探索 · 三维",
    7,
    "One subject, many visual languages. A series exploring material, geometry, and contrasting treatments of dice.",
    "同一个主题，多种视觉语言。围绕骰子的材质、几何与不同风格展开探索。",
    "dice.html",
  ],
  [
    "make",
    "MAKE",
    "Visual communication",
    "视觉传达",
    2,
    "A visual series exploring the material and expressive possibilities of the word MAKE.",
    "围绕 MAKE 这一文字主题，探索材质与视觉表达的可能性。",
    "index.html",
  ],
  [
    "rivers",
    "Rivers Flowing",
    "Poster · Visual communication",
    "海报 · 视觉传达",
    3,
    "A poster series working with natural textures, image, and type.",
    "结合自然纹理、图像和字体编排的海报系列。",
    "river.html",
  ],
  [
    "empire",
    "My Empire",
    "Poster design",
    "海报设计",
    2,
    "Poster compositions combining artwork imagery with a strong typographic hierarchy.",
    "结合艺术图像与清晰文字层级的海报编排。",
    "My_Empire.html",
  ],
  [
    "collector",
    "The Collector",
    "Book · Visual storytelling",
    "书籍 · 视觉叙事",
    5,
    "A visual sequence presented across a cover and illustrated book spreads.",
    "通过封面与连续内页展开的视觉叙事。",
    "Star.html",
  ],
  [
    "how",
    "How to Put an Elephant into the Fridge",
    "Book design",
    "书籍设计",
    5,
    "A book project exploring playful visual storytelling across a sequence of pages.",
    "通过连续页面探索趣味视觉叙事的书籍项目。",
    "LetterPress.html",
  ],
  [
    "type",
    "Practice in Type",
    "Typographic studies",
    "字体编排练习",
    3,
    "Compositional exercises in scale, direction, rhythm, and typographic hierarchy.",
    "围绕大小、方向、节奏和文字层级展开的构图练习。",
    "Don.html",
  ],
  [
    "cube",
    "Cube",
    "Form · Print",
    "形态 · 印刷",
    2,
    "An exploration of the printed page as a surface for geometric form.",
    "将印刷页面作为几何形态表达载体的探索。",
    "Cube.html",
  ],
  [
    "photo",
    "Photographic Study",
    "Photography",
    "摄影",
    1,
    "A photographic work from my visual archive.",
    "来自个人视觉创作档案的摄影作品。",
    "index.html",
  ],
  [
    "sculpture",
    "Sculpture Study",
    "Objects · Fine art",
    "物件 · 艺术",
    1,
    "A three-dimensional work from my material studies.",
    "来自材料探索中的立体作品。",
    "index.html",
  ],
].map(([id, name, category, zh, n, desc, cn, page]) => ({
  id,
  name,
  category,
  zh,
  desc,
  cn,
  images: imgs(id, n, id === "collector" ? 1 : 0),
  url: `https://github.com/Ksink012/Portfolio/blob/main/${page}`,
}));
const technical = [
  {
    id: "luca",
    name: "LUCA BUBU",
    category: "Experience design · Web concept",
    zh: "体验设计 · 网页概念",
    desc: "A pet-friendly trail discovery concept for Bellevue, bringing walk difficulty, leash rules, and amenities into one map-based experience.",
    cn: "面向 Bellevue 的宠物友好步道探索概念，将步道难度、牵绳规则和配套设施整合到地图体验中。",
    detail:
      "The project brief defines a filterable map for everyday walks and weekend adventures. The repository documents the intended experience and deliverables.",
    cnDetail:
      "项目文档定义了面向日常散步与周末探索的筛选式地图体验，记录了目标用户、需求与计划交付内容。",
    stack: ["Experience design", "Maps", "Web"],
    repo: "clientproject",
    tone: "green",
    symbol: "↗",
  },
  {
    id: "reader",
    name: "DuckReader",
    category: "Desktop tool · Python",
    zh: "桌面工具 · Python",
    desc: "A TXT reader with bookmarks, saved progress, adjustable typography, and a distraction-free transparent reading mode.",
    cn: "支持 TXT 文件、书签、进度保存与字体调整的阅读器，并提供隐藏界面的透明阅读模式。",
    detail:
      "The repository includes tkinter and PyQt6 versions. Its README documents keyboard navigation, independent type and line-spacing controls, and local progress storage.",
    cnDetail:
      "仓库包含 tkinter 和 PyQt6 版本，说明文档记录了键盘操作、独立字号与行距设置，以及本地阅读进度存储。",
    stack: ["Python", "PyQt6", "Desktop UX"],
    repo: "DuckReader",
    tone: "blue",
    symbol: "Aa",
  },
  {
    id: "duckcup",
    name: "Duckcup",
    category: "Interactive systems · React",
    zh: "交互系统 · React",
    desc: "A tabletop game companion for building characters, tracking status effects, and organizing game information.",
    cn: "用于构建角色、追踪状态效果和管理游戏信息的桌游辅助工具。",
    detail:
      "Built with React, TypeScript, Zustand, and Tailwind CSS. Character building and status management are documented; multi-group and victory systems are listed as work in progress.",
    cnDetail:
      "基于 React、TypeScript、Zustand 与 Tailwind CSS。文档记录了角色构建和状态管理；多组与胜利系统仍列为开发中。",
    stack: ["React", "TypeScript", "Zustand"],
    repo: "Duckcup",
    tone: "orange",
    symbol: "{ }",
  },
].map((p) => ({ ...p, url: `https://github.com/YifeiL1122/${p.repo}` }));
const translations = {
  en: {
    work: "Work",
    about: "About",
    contact: "Get in touch",
    eyebrow: "Suzy Yifei Liu / Design & Technology",
    one: "A visual mind.",
    two: "A builder’s instinct.",
    intro:
      "I explore ideas through type, images, objects, and code. From the printed page to an interactive experience, I like making things worth spending time with.",
    explore: "Explore my work",
    selected: "Selected work",
    heading: "Different mediums. The same curiosity.",
    all: "Everything",
    design: "Design & image",
    code: "Code & interaction",
    more: "Explore the full design archive",
    less: "Show selected work",
    codeLine: "Turning curiosity into things you can use.",
    aboutLabel: "A little about me",
    aboutHeading: "A visual designer.\nA hands-on builder.",
    bio: "My work spans UI/UX, visual communication, and creative technology. In a student-team collaboration with T-Mobile, I worked on UI/UX and user-flow mapping for a local advertising service.",
    bioMore:
      "My visual archive includes books, typography, and photography. Alongside it, I build small tools to explore how an interface works in practice.",
    contactLabel: "CONTACT",
    contactHeading: "Let’s talk.",
    email: "Email me",
    footer: "Design & technology",
    top: "Back to top ↑",
    source: "View source",
    close: "Close project",
    next: "Next image",
    prev: "Previous image",
    inside: "Inside the project",
    gallery: "Project gallery",
  },
  zh: {
    work: "作品",
    about: "关于",
    contact: "联系我",
    eyebrow: "Suzy Yifei Liu / 设计与技术",
    one: "用视觉思考。",
    two: "用代码实现。",
    intro:
      "在字体、图像、物件与代码之间探索。从印刷页面到交互体验，我喜欢把想法做成值得停留的作品。",
    explore: "探索我的作品",
    selected: "精选作品",
    heading: "不同的媒介，同样的好奇心。",
    all: "全部作品",
    design: "设计与图像",
    code: "代码与交互",
    more: "展开完整设计作品",
    less: "收起为精选作品",
    codeLine: "将好奇心写成可以使用的工具。",
    aboutLabel: "关于我",
    aboutHeading: "我是 Suzy，\n做设计，也动手实现。",
    bio: "我的工作横跨 UI/UX、视觉传达和创意技术。在学生团队与 T-Mobile 的合作项目中，我负责 UI/UX 设计与用户流程梳理。",
    bioMore:
      "我的视觉创作包括书籍、字体与摄影。我也制作小工具，在实际使用中探索界面与交互。",
    contactLabel: "联系",
    contactHeading: "聊聊你的想法。",
    email: "发邮件给我",
    footer: "设计与技术",
    top: "回到顶部 ↑",
    source: "查看源项目",
    close: "关闭作品",
    next: "下一张",
    prev: "上一张",
    inside: "项目实现",
    gallery: "作品画廊",
  },
};

function Project({ item, lang, onClose }) {
  const ref = useRef(null),
    [index, setIndex] = useState(0),
    [perspective, setPerspective] = useState("outcome"),
    t = translations[lang];
  useEffect(() => {
    ref.current.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, []);
  const move = (n) =>
    setIndex((i) => (i + n + item.images.length) % item.images.length);
  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (!item.images || e.target instanceof HTMLInputElement) return;
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-bar">
          <span>{lang === "zh" ? item.zh : item.category}</span>
          <button
            autoFocus
            onClick={onClose}
            className="close-button"
            aria-label={t.close}
          >
            ×
          </button>
        </div>
        <h2 id="project-title">{item.name}</h2>
        <p className="dialog-desc">{lang === "zh" ? item.cn : item.desc}</p>
        {item.id === "tmobile" && (
          <div
            className="perspective-tabs"
            role="tablist"
            aria-label={lang === "zh" ? "案例视角" : "Case perspective"}
          >
            {[
              ["outcome", "Final experience", "最终效果"],
              ["process", "Design process", "设计过程"],
            ].map(([key, en, cn]) => (
              <button
                key={key}
                id={`perspective-${key}`}
                role="tab"
                aria-selected={perspective === key}
                aria-controls="perspective-panel"
                tabIndex={perspective === key ? 0 : -1}
                onKeyDown={(e) => {
                  if (
                    !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)
                  )
                    return;
                  e.preventDefault();
                  e.stopPropagation();
                  const next =
                    e.key === "Home"
                      ? "outcome"
                      : e.key === "End"
                        ? "process"
                        : perspective === "outcome"
                          ? "process"
                          : "outcome";
                  setPerspective(next);
                  e.currentTarget.parentElement
                    .querySelector(`#perspective-${next}`)
                    ?.focus();
                }}
                onClick={() => setPerspective(key)}
              >
                {lang === "zh" ? cn : en}
              </button>
            ))}
          </div>
        )}
        <div
          id="perspective-panel"
          role={item.id === "tmobile" ? "tabpanel" : undefined}
          aria-labelledby={
            item.id === "tmobile" ? `perspective-${perspective}` : undefined
          }
        >
          {perspective === "process" ? (
            <TMobileProcess item={item} lang={lang} />
          ) : (
            <>
              {item.facts && (
                <dl className="case-facts">
                  {item.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{lang === "zh" ? f.zhLabel : f.label}</dt>
                      <dd>{lang === "zh" ? f.zhValue : f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {item.composition && (
                <section
                  className="case-system"
                  aria-labelledby="case-system-title"
                >
                  <p className="eyebrow">
                    SYSTEM OVERVIEW /{" "}
                    {lang === "zh" ? "项目构成" : "PROJECT COMPOSITION"}
                  </p>
                  <h3 id="case-system-title">
                    {lang === "zh"
                      ? "从商家平台，到家庭网关，再到线下消费"
                      : "From merchant platform to home gateway to local store"}
                  </h3>
                  <p>
                    {lang === "zh"
                      ? "将广告创作、自动竞价与内容审核接入实体网关屏幕，消费者扫码保存优惠，连接到之后的到店消费。"
                      : "Ad creation, automated bidding, and content review feed a physical gateway screen. Customers scan and save offers for a later store visit."}
                  </p>
                  <ol>
                    {item.composition.map((part) => (
                      <li key={part.en}>{lang === "zh" ? part.zh : part.en}</li>
                    ))}
                  </ol>
                </section>
              )}
              {item.images ? (
                <>
                  {["alphabet", "keyboard", "silken"].includes(item.id) ? (
                    <VisualExperience
                      item={item}
                      index={index}
                      onIndex={setIndex}
                      lang={lang}
                    />
                  ) : (
                    <div
                      className={`gallery-main ${item.composition && index === 0 ? "gallery-project-poster" : ""}`}
                    >
                      <img
                        src={item.images[index]}
                        alt={`${item.name} - ${index + 1}`}
                      />
                    </div>
                  )}
                  {item.composition && index === 0 && (
                    <a
                      className="poster-original text-link"
                      href={item.images[0]}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {lang === "zh" ? "打开完整海报 ↗" : "Open full poster ↗"}
                    </a>
                  )}
                  {item.imageCaptions?.[index] && (
                    <p className="gallery-caption" aria-live="polite">
                      {lang === "zh"
                        ? item.imageCaptions[index].zh
                        : item.imageCaptions[index].en}
                    </p>
                  )}
                  <div className="gallery-controls">
                    <button
                      onClick={() => move(-1)}
                      disabled={item.images.length < 2}
                      aria-label={t.prev}
                    >
                      ←
                    </button>
                    <span aria-live="polite">
                      {index + 1} / {item.images.length}
                    </span>
                    <button
                      onClick={() => move(1)}
                      disabled={item.images.length < 2}
                      aria-label={t.next}
                    >
                      →
                    </button>
                  </div>
                  <div className="thumbnails" aria-label={t.gallery}>
                    {item.images.map((src, i) => (
                      <button
                        key={src}
                        className={index === i ? "active" : ""}
                        aria-label={`${t.gallery} ${i + 1}`}
                        aria-pressed={index === i}
                        onClick={() => setIndex(i)}
                      >
                        <img src={src} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className={`code-detail ${item.tone}`}>
                  <span className="code-symbol" aria-hidden="true">
                    {item.symbol}
                  </span>
                  <h3>{t.inside}</h3>
                  <p>{lang === "zh" ? item.cnDetail : item.detail}</p>
                  <div className="stack">
                    {item.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {item.timeline && (
                <section
                  className="case-process"
                  aria-labelledby="case-timeline-title"
                >
                  <p className="eyebrow">
                    01 / {lang === "zh" ? "项目过程" : "PROJECT PROCESS"}
                  </p>
                  <h3 id="case-timeline-title">
                    {lang === "zh"
                      ? "从探索到交付"
                      : "From exploration to delivery"}
                  </h3>
                  <ol className="case-timeline">
                    {item.timeline.map((step) => (
                      <li key={step.title}>
                        <span>{lang === "zh" ? step.zhDate : step.date}</span>
                        <h4>{lang === "zh" ? step.zhTitle : step.title}</h4>
                        <p>{lang === "zh" ? step.zhBody : step.body}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
              {item.workflow && (
                <section
                  className="case-process"
                  aria-labelledby="case-flow-title"
                >
                  <p className="eyebrow">
                    02 / {lang === "zh" ? "服务流程" : "SERVICE FLOW"}
                  </p>
                  <h3 id="case-flow-title">
                    {lang === "zh"
                      ? "连接商家、屏幕与消费者"
                      : "Connecting merchants, screens, and customers"}
                  </h3>
                  <ol className="case-workflow">
                    {item.workflow.map((step, i) => (
                      <li key={step.title}>
                        <span>
                          {String(i + 1).padStart(2, "0")} /{" "}
                          {lang === "zh" ? step.zhActor : step.actor}
                        </span>
                        <h4>{lang === "zh" ? step.zhTitle : step.title}</h4>
                        <p>{lang === "zh" ? step.zhBody : step.body}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
              {item.caseStudy && (
                <div className="case-study">
                  {item.caseStudy.map((section) => (
                    <section key={section.heading}>
                      <h3>
                        {lang === "zh" ? section.zhHeading : section.heading}
                      </h3>
                      <p>{lang === "zh" ? section.zhBody : section.body}</p>
                    </section>
                  ))}
                </div>
              )}
              {item.sources ? (
                <div className="case-sources">
                  {item.sources.map((link) => (
                    <a
                      className="text-link"
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {lang === "zh" && link.zhLabel
                        ? link.zhLabel
                        : link.label}{" "}
                      ↗
                    </a>
                  ))}
                </div>
              ) : (
                <a
                  className="text-link"
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.source}
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default function Portfolio() {
  const [lang, setLang] = useState(() => {
      try {
        return localStorage.getItem("portfolio-language") === "zh"
          ? "zh"
          : "en";
      } catch {
        return "en";
      }
    }),
    [project, setProject] = useState(null),
    t = translations[lang];
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash)
      document
        .getElementById(decodeURIComponent(hash))
        ?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try {
      localStorage.setItem("portfolio-language", lang);
    } catch {
      /* Optional persistence. */
    }
  }, [lang]);
  return (
    <>
      <a className="skip-link" href="#main">
        {lang === "zh" ? "跳到主要内容" : "Skip to content"}
      </a>
      <PixelEntrance lang={lang} />
      <div className="portfolio-shell" id="portfolio">
        <header className="site-header">
          <a href="#" className="wordmark" aria-label="Suzy Yifei Liu home">
            suzy<span>liu</span>
          </a>
          <nav aria-label={lang === "zh" ? "主导航" : "Main navigation"}>
            <a href="#work">{t.work}</a>
            <a href="#about">{t.about}</a>
            <a href="#contact" className="contact-nav">
              {t.contact}
              <span aria-hidden="true">↗</span>
            </a>
            <button
              className="language-switch"
              aria-label={lang === "en" ? "切换到中文" : "Switch to English"}
              onClick={() => setLang(lang === "en" ? "zh" : "en")}
            >
              {lang === "en" ? "中文" : "EN"}
            </button>
          </nav>
        </header>
        <main id="main">
          <ProjectShowcase
            lang={lang}
            technical={technical}
            visual={visual}
            onProject={setProject}
          />
          <section id="about" className="about-section">
            <div className="about-image">
              <img
                src="/work/keyboard-1.webp"
                alt="Detail from Keyboard, a photographic study by Suzy Yifei Liu"
                loading="lazy"
              />
            </div>
            <div className="about-copy">
              <h2>{t.aboutHeading}</h2>
              <p>{t.bio}</p>
              <p className="muted">{t.bioMore}</p>
              <div className="about-links">
                <a
                  href="https://github.com/YifeiL1122"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.instagram.com/liu_s012/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram ↗
                </a>
              </div>
            </div>
          </section>
          <section id="contact" className="contact-section">
            <div className="contact-layout">
              <h2>{t.contactHeading}</h2>
              <a className="contact-button" href="mailto:yifeil29@uw.edu">
                <span>yifeil29@uw.edu</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </section>
        </main>
        <footer>
          <span>© {new Date().getFullYear()} Suzy Yifei Liu</span>
          <span>{t.footer}</span>
          <a href="#">{t.top}</a>
        </footer>
      </div>
      {project && (
        <Project
          key={project.id}
          item={project}
          lang={lang}
          onClose={() => setProject(null)}
        />
      )}
    </>
  );
}
