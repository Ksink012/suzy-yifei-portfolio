export default function TMobileProcess({ item, lang }) {
  const zh = lang === "zh";
  const text = (en, cn) => (zh ? cn : en);
  return (
    <div className="process-perspective">
      <div className="process-intro">
        <h3>{text("How the service took shape", "服务是怎样被梳理出来的")}</h3>
        <p>
          {text(
            "The team's original flow board and project records show how the system developed. My contribution was UI/UX design and user-flow mapping within the student team.",
            "团队原始流程板与项目记录呈现了系统的发展过程。我在学生团队中负责 UI/UX 设计与用户流程梳理。",
          )}
        </p>
      </div>
      <figure className="process-board">
        <img
          src="/work/tmobile/flow-source.webp"
          alt={text(
            "Original team flow board connecting the platform, gateway and coupon journey",
            "团队原始流程板，连接平台、网关与优惠券流程",
          )}
        />
        <figcaption>
          {text(
            "Original team artifact, preserved from FigJam.",
            "来自团队 FigJam 的原始材料。",
          )}
        </figcaption>
        <a href={item.sources[0].url} target="_blank" rel="noreferrer">
          {text("Explore the full flow board", "查看完整原始流程板")} ↗
        </a>
      </figure>
      <section className="process-decisions">
        <h3>{text("The design questions", "设计中需要厘清的问题")}</h3>
        <div>
          <article>
            <h4>{text("Who does what?", "谁来完成哪一步？")}</h4>
            <p>
              {text(
                "Separate merchant creation and campaign tasks from administrator review, then make the handoff to the device and customer explicit.",
                "分清商家的创作与投放任务、管理员的审核任务，以及网关和消费者的后续环节。",
              )}
            </p>
          </article>
          <article>
            <h4>
              {text(
                "What does the merchant need to enter?",
                "商家需要输入什么？",
              )}
            </h4>
            <p>
              {text(
                "Connect creative assets, budget, ZIP codes and time slots into a coherent campaign flow. The subsystem plan identifies my work as Bidding UX & Merchant Dashboard.",
                "将创意素材、预算、邮编和时段连成广告计划流程。子系统记录将我的具体分工列为 Bidding UX & Merchant Dashboard。",
              )}
            </p>
          </article>
          <article>
            <h4>{text("Where does the screen lead?", "看到屏幕以后呢？")}</h4>
            <p>
              {text(
                "Trace the journey beyond display: scanning, saving an offer and taking it to a later store visit.",
                "沿着展示之后的路径继续梳理：扫码、保存优惠，以及后续到店消费。",
              )}
            </p>
          </article>
        </div>
      </section>
      <section className="case-process">
        <h3>{text("From exploration to integration", "从探索到集成")}</h3>
        <ol className="case-timeline">
          {item.timeline.map((s) => (
            <li key={s.title}>
              <span>{zh ? s.zhDate : s.date}</span>
              <h4>{zh ? s.zhTitle : s.title}</h4>
              <p>{zh ? s.zhBody : s.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <p className="process-note">
        {text(
          "These materials document the team process. They do not attribute the entire system or all research to one person.",
          "以上材料用于呈现团队过程；个人职责以已确认的分工为准。",
        )}
      </p>
    </div>
  );
}
