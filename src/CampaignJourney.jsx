"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function CampaignJourney({ lang }) {
  const zh = lang === "zh";
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [saved, setSaved] = useState(false);
  const text = (en, cn) => (zh ? cn : en);
  const stages = [
    [
      "Prepare the ad",
      "准备广告",
      "The merchant creates an offer and chooses where and when it runs.",
      "商家制作优惠内容，选择投放地区与时段。",
    ],
    [
      "Review the content",
      "审核内容",
      "An administrator reviews the creative before delivery.",
      "管理员审核广告内容，再进入投放环节。",
    ],
    [
      "Reach the home",
      "送达家庭屏幕",
      "Approved content appears on a gateway in the selected area.",
      "已批准的内容出现在选定地区的家庭网关屏幕。",
    ],
    [
      "Scan the offer",
      "扫码领取",
      "A customer scans the screen to take the offer with them.",
      "消费者扫描屏幕，将优惠从家庭带到线下。",
    ],
    [
      "Save for a visit",
      "保存以备到店",
      "Save this demonstration offer to complete the journey.",
      "保存这张演示优惠，完成从广告到到店的流程。",
    ],
  ];
  useEffect(() => {
    if (!playing) return;
    if (step >= stages.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStep((s) => s + 1), 1800);
    return () => window.clearTimeout(timer);
  }, [playing, step]);
  const select = (n) => {
    setStep(n);
    setPlaying(false);
    setStarted(true);
    setSaved(false);
  };
  const start = () => {
    setStep(0);
    setSaved(false);
    setStarted(true);
    setPlaying(!reduce);
  };
  const actor = Math.min(step, 3);
  return (
    <section className="campaign-journey" aria-labelledby="journey-title">
      <div className="journey-heading">
        <div>
          <h4 id="journey-title">
            {text("Follow one advertisement.", "跟随一条广告。")}
          </h4>
          <p>
            {text(
              "An interactive walkthrough of the proposed service.",
              "用一次互动，理解整个服务如何连接。",
            )}
          </p>
        </div>
        <button className="journey-start" onClick={start}>
          {started
            ? text("Start again", "重新开始")
            : text("Publish a demo ad", "发布一条演示广告")}{" "}
          <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="journey-track">
        {[
          ["Merchant", "商家"],
          ["Administrator", "管理员"],
          ["Home gateway", "家庭网关"],
          ["Customer", "消费者"],
        ].map(([en, cn], i) => (
          <div
            key={en}
            className={`journey-station ${actor === i ? "current" : ""} ${actor > i ? "passed" : ""}`}
          >
            <span className="station-number">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h5>{text(en, cn)}</h5>
            <div className={`station-space station-${i}`}>
              {i === 2 && (
                <div className="journey-gateway" aria-hidden="true">
                  <div className="gateway-screen" />
                  <div className="gateway-buttons">▪ ▪ ▪</div>
                </div>
              )}
              {actor === i && (
                <motion.div
                  className={`journey-ad ${saved ? "ad-saved" : ""}`}
                  layoutId="campaign-ad"
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 110, damping: 22 }
                  }
                >
                  <span>
                    {saved
                      ? text("SAVED", "已保存")
                      : text("LOCAL OFFER", "本地优惠")}
                  </span>
                  <strong>{saved ? "✓" : "T-Ads"}</strong>
                  <span>{text("DEMO", "演示")}</span>
                </motion.div>
              )}
            </div>
            <span className="station-state">
              {actor === i
                ? text("Current step", "当前环节")
                : actor > i
                  ? text("Complete", "已完成")
                  : text("Up next", "后续环节")}
            </span>
          </div>
        ))}
      </div>
      <div className="journey-status" aria-live="polite">
        <span className="journey-count">
          {String(step + 1).padStart(2, "0")} / 05
        </span>
        <div>
          <h5>{text(stages[step][0], stages[step][1])}</h5>
          <p>
            {saved
              ? text(
                  "Demonstration offer saved. The service connects a home screen to a future store visit.",
                  "演示优惠已保存。这套服务把家庭屏幕连接到之后的到店消费。",
                )
              : text(stages[step][2], stages[step][3])}
          </p>
        </div>
        {step === 4 ? (
          <button
            className="journey-save"
            disabled={saved}
            onClick={() => setSaved(true)}
          >
            {saved
              ? text("Saved", "已保存")
              : text("Save demo offer", "保存演示优惠")}
          </button>
        ) : (
          <button className="journey-next" onClick={() => select(step + 1)}>
            {text("Next step", "下一步")} →
          </button>
        )}
      </div>
      <div className="journey-controls">
        <div
          className="journey-steps"
          aria-label={text("Choose a journey step", "选择流程环节")}
        >
          {stages.map((s, i) => (
            <button
              key={s[0]}
              aria-current={step === i ? "step" : undefined}
              aria-label={text(s[0], s[1])}
              onClick={() => select(i)}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
        {started && step < 4 && (
          <button onClick={() => setPlaying(!playing)}>
            {playing ? text("Pause", "暂停播放") : text("Play", "继续播放")}
          </button>
        )}
        <p>
          {text(
            "Service demonstration. No advertising is submitted.",
            "服务流程演示，不会实际提交广告。",
          )}
        </p>
      </div>
    </section>
  );
}
