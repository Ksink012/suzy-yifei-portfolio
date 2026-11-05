"use client";

import { useId, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { tmobileProject } from "./tmobile-case";
import "./tmobile-story.css";
import CampaignJourney from "./CampaignJourney";

const poster = "/work/tmobile/final-project-poster.webp";

function PosterLayer({ part, className }) {
  const id = useId().replace(/:/g, "");
  const router = part === "router";
  return (
    <svg
      className={className}
      viewBox={
        router
          ? "245 217 248 361"
          : part === "city"
            ? "365 3 283 177"
            : "557 266 76 109"
      }
      aria-hidden="true"
    >
      <defs>
        <clipPath id={id}>
          {router ? (
            <path d="M312 248 Q319 241 335 237 L419 225 Q437 225 447 239 L470 267 Q481 281 478 302 L465 406 Q457 462 435 514 L421 549 L412 551 L409 565 L392 572 L378 562 L335 549 L328 552 L318 542 L296 532 L287 520 Q268 495 260 453 Q247 409 258 369 Q273 316 295 276 Z" />
          ) : part === "city" ? (
            <rect x="365" y="3" width="283" height="177" />
          ) : (
            <rect x="557" y="266" width="76" height="109" />
          )}
        </clipPath>
      </defs>
      <image href={poster} width="651" height="758" clipPath={`url(#${id})`} />
    </svg>
  );
}

export default function TMobileStory({ lang, onProject }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const titleX = useTransform(p, [0, 0.55, 1], [0, -120, -200]);
  const titleY = useTransform(p, [0, 1], [0, -90]);
  const introOpacity = useTransform(p, [0, 0.28, 0.52], [1, 1, 0]);
  const deviceX = useTransform(
    p,
    [0, 0.3, 0.65, 1],
    ["10%", "-25%", "-90%", "-105%"],
  );
  const deviceY = useTransform(p, [0, 0.5, 1], [70, -20, -60]);
  const deviceRotate = useTransform(p, [0, 0.5, 1], [-9, 0, 8]);
  const deviceScale = useTransform(p, [0, 0.45, 1], [0.92, 1.08, 0.82]);
  const cityX = useTransform(p, [0, 1], [0, 160]);
  const cityY = useTransform(p, [0, 1], [0, -180]);
  const cityOpacity = useTransform(p, [0, 0.55, 1], [0.8, 0.45, 0.12]);
  const ticketY = useTransform(p, [0, 1], [100, -240]);
  const ticketOpacity = useTransform(p, [0, 0.35, 0.6], [1, 1, 0]);
  const ticketRotate = useTransform(p, [0, 1], [12, -13]);
  const systemOpacity = useTransform(p, [0.48, 0.7, 1], [0, 1, 1]);
  const systemY = useTransform(p, [0.27, 0.65, 1], [100, 0, -15]);
  const orbitRotate = useTransform(p, [0, 1], [-20, 30]);
  const zh = lang === "zh";
  const text = (en, cn) => (zh ? cn : en);
  const moving = (styles) => (reduce ? {} : styles);

  return (
    <article
      ref={ref}
      className={`tmobile-story ${reduce ? "story-reduced" : ""}`}
      aria-labelledby="tmobile-story-title"
    >
      <div className="story-stage">
        <div className="story-scene">
          <div className="story-credit">
            <span>01 / T-MOBILE</span>
            <span>
              {text(
                "STUDENT COLLABORATION · 2025–2026",
                "学生团队合作项目 · 2025–2026",
              )}
            </span>
          </div>
          <motion.div
            className="story-city"
            style={moving({ x: cityX, y: cityY, opacity: cityOpacity })}
          >
            <PosterLayer part="city" />
          </motion.div>
          <motion.div
            className="story-orbit"
            style={moving({ rotate: orbitRotate })}
            aria-hidden="true"
          />
          <motion.div
            className="story-intro"
            style={moving({ x: titleX, y: titleY, opacity: introOpacity })}
          >
            <p className="story-kicker">
              {text(
                "A new role for the home gateway.",
                "让家庭网关，连接本地生意。",
              )}
            </p>
            <h3 id="tmobile-story-title">
              From Router
              <br />
              <span>to Revenue.</span>
            </h3>
            <p className="story-deck">
              {text(
                "A local advertising service connecting small businesses, home screens, and the next store visit.",
                "将本地商家、家庭屏幕与到店消费连接起来的广告服务。",
              )}
            </p>
          </motion.div>
          <motion.div
            className="story-device"
            style={moving({
              x: deviceX,
              y: deviceY,
              rotate: deviceRotate,
              scale: deviceScale,
            })}
          >
            <PosterLayer part="router" />
          </motion.div>
          <motion.div
            className="story-offer"
            style={moving({
              y: ticketY,
              rotate: ticketRotate,
              opacity: ticketOpacity,
            })}
          >
            <PosterLayer part="offer" />
            <span>{text("ON SCREEN. INTO STORE.", "从屏幕，到店内。")}</span>
          </motion.div>
          <motion.div
            className="story-system"
            style={moving({ y: systemY, opacity: systemOpacity })}
          >
            <p className="story-kicker">
              {text("ONE CONNECTED SERVICE", "一个完整的服务系统")}
            </p>
            <h4>
              {text("The screen is just", "屏幕，")}
              <br />
              <span>{text("the beginning.", "只是起点。")}</span>
            </h4>
            <ol className="story-pipeline">
              <li>
                <span>01</span>
                <div>
                  <strong>{text("Create & place", "创作与投放")}</strong>
                  <p>
                    {text(
                      "Merchant tools, templates, targeting & bidding.",
                      "商家工具、广告模板、定向与竞价。",
                    )}
                  </p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <strong>{text("Review & deliver", "审核与送达")}</strong>
                  <p>
                    {text(
                      "Approved content reaches the gateway screen.",
                      "审核后的内容送达家庭网关屏幕。",
                    )}
                  </p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <strong>{text("Scan & visit", "扫码与到店")}</strong>
                  <p>
                    {text(
                      "Save an offer. Bring it into the real world.",
                      "保存优惠，连接之后的线下消费。",
                    )}
                  </p>
                </div>
              </li>
            </ol>
          </motion.div>
          <div className="story-bottom">
            <span>
              {text("UI/UX DESIGN & USER FLOWS", "UI/UX 设计与用户流程")}
            </span>
            <span className="story-scroll">
              {text("SCROLL TO EXPLORE", "继续滚动探索")} ↓
            </span>
          </div>
          <motion.div
            className="story-progress"
            style={{ scaleX: reduce ? 1 : p }}
            aria-hidden="true"
          />
        </div>
      </div>
      <CampaignJourney lang={lang} />
      <div className="story-handoff">
        <div>
          <p className="eyebrow">T-MOBILE / FROM ROUTER TO REVENUE</p>
          <h4>
            {text(
              "A physical screen. A complete service.",
              "一块实体屏幕，一套完整服务。",
            )}
          </h4>
        </div>
        <p>
          {text(
            "Explore the project structure, original poster, user flows, and the work I contributed within the student team.",
            "查看项目构成、原始海报、用户流程，以及我在学生团队中的设计工作。",
          )}
        </p>
        <button
          className="project-action"
          onClick={() => onProject(tmobileProject)}
        >
          {text("Explore the project", "查看项目案例")}
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  );
}
