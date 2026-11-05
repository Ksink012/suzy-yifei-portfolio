export const tmobileProject = {
  id: "tmobile",
  name: "T-Ads on 5G Gateway",
  category: "T-Mobile collaboration · UI/UX & merchant experience",
  zh: "T-Mobile 合作项目 · UI/UX 与商家体验",
  desc: "A student-team collaboration with T-Mobile exploring a local advertising service for small and medium businesses, delivered through 5G Home Internet gateway screens.",
  cn: "学生团队与 T-Mobile 合作，探索面向本地中小商家的广告服务，将广告从商家平台送达 5G 家庭网关屏幕。",
  images: [
    "/work/tmobile/final-project-poster.webp",
    "/work/tmobile/flow-source.webp",
    "/work/tmobile/poster.webp",
    "/work/tmobile/qrcode.webp",
    "/work/tmobile/coupon.webp",
    "/work/tmobile/bidding.webp",
    "/work/tmobile/dashboard.webp",
  ],
  imageCaptions: [
    {
      en: "From Router to Revenue — final project poster, showing the physical gateway, advertising pipeline, business model, and validation summary.",
      zh: "From Router to Revenue — 项目最终海报，汇总实体网关、广告部署链路、商业模式与验证内容。",
    },
    {
      en: "Original team FigJam: platform, gateway, database, and coupon journey.",
      zh: "团队原始 FigJam：平台、网关、数据库与优惠券流程。",
    },
    {
      en: "Ad creation: promotion content and a live poster preview.",
      zh: "广告创作模块：促销内容与海报实时预览。",
    },
    {
      en: "QR codes connect the gateway screen to customer actions.",
      zh: "二维码将网关屏幕与消费者的后续操作连接起来。",
    },
    {
      en: "Coupon preview in the ad-creation workflow.",
      zh: "广告创作流程中的优惠券预览。",
    },
    {
      en: "Campaign targeting and scheduling — one supporting interface in the system.",
      zh: "广告地区与时段设置，属于整体系统的一个界面环节。",
    },
    {
      en: "Supporting detail: merchant dashboard. Values are prototype sample data.",
      zh: "辅助细节：商家看板，数值为原型演示数据。",
    },
  ],
  composition: [
    { en: "Ad placement & pricing", zh: "广告位与定价" },
    { en: "Ad generation", zh: "广告生成" },
    { en: "Automated bidding", zh: "自动竞价" },
    { en: "Content review", zh: "内容审核" },
    { en: "Gateway delivery", zh: "网关投放" },
    { en: "Monitoring & feedback", zh: "监测与反馈" },
  ],
  url: "https://tadsintegration.web.app/",
  sources: [
    {
      label: "User-flow board",
      zhLabel: "原始流程板",
      url: "https://www.figma.com/board/4S9m0CIQ5vfwXPzl9qvPj7/TADTBD?node-id=4-141",
    },
    {
      label: "Interactive prototype",
      zhLabel: "交互原型",
      url: "https://tadsintegration.web.app/",
    },
    {
      label: "Final demo video",
      zhLabel: "最终演示视频",
      url: "https://drive.google.com/file/d/1mQJywEYvSWyxa7rf8Yprk-nj4rLxolPw/view?usp=sharing",
    },
    {
      label: "Prototype code",
      zhLabel: "原型代码",
      url: "https://github.com/YifeiL1122/TADTBD",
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
    {
      label: "Timeline",
      zhLabel: "项目周期",
      value: "Fall 2025 - Winter 2026",
      zhValue: "2025 秋季 - 2026 冬季",
    },
  ],
  timeline: [
    {
      date: "Fall 2025",
      zhDate: "2025 秋季",
      title: "Discover the screen's role",
      zhTitle: "探索网关屏幕的价值",
      body: "Sponsor kickoff, market and audience analysis, gateway-user interviews, and stakeholder discussions.",
      zhBody:
        "从合作方沟通、市场与受众分析、网关用户访谈及利益相关者讨论开始。",
    },
    {
      date: "Late fall",
      zhDate: "秋季后期",
      title: "Define the merchant journey",
      zhTitle: "定义商家任务路径",
      body: "The scope developed toward a local-business platform, with merchant and administrator workflows mapped in FigJam.",
      zhBody:
        "方向逐步收敛到本地商家广告平台，并在 FigJam 中梳理商家和管理员流程。",
    },
    {
      date: "Winter 2026",
      zhDate: "2026 冬季",
      title: "Connect the service system",
      zhTitle: "串联服务系统",
      body: "The integrated prototype connected ad creation, automated bidding, review, gateway delivery, and coupon saving.",
      zhBody: "集成原型串联广告创作、自动竞价、审核、网关投放与优惠券保存。",
    },
    {
      date: "Final review",
      zhDate: "最终交付阶段",
      title: "Integrate, test, iterate",
      zhTitle: "集成、测试与迭代",
      body: "The log records end-to-end and field-validation reviews, a February revision PRD, and the final presentation and demo video.",
      zhBody:
        "记录涵盖端到端及实地验证评审、2 月修订 PRD，以及最终汇报与演示视频。",
    },
  ],
  workflow: [
    {
      actor: "Merchant",
      zhActor: "商家",
      title: "Create the ad",
      zhTitle: "创建广告",
      body: "Register, add promotion details, and prepare a poster and QR code.",
      zhBody: "注册并填写促销信息，准备海报和二维码。",
    },
    {
      actor: "Merchant",
      zhActor: "商家",
      title: "Set the campaign",
      zhTitle: "设置投放",
      body: "Choose ZIP codes, dates, time slots, and a campaign budget.",
      zhBody: "选择邮编、日期、时段与广告计划预算。",
    },
    {
      actor: "Administrator",
      zhActor: "管理员",
      title: "Review the content",
      zhTitle: "审核内容",
      body: "Review the submitted creative before it is approved for delivery.",
      zhBody: "审核提交的广告内容，再批准投放。",
    },
    {
      actor: "Gateway",
      zhActor: "网关设备",
      title: "Display the ad",
      zhTitle: "展示广告",
      body: "Deliver the approved content to the selected gateway screens and time windows.",
      zhBody: "在选定地区和时段，将已批准内容送达网关屏幕。",
    },
    {
      actor: "Customer",
      zhActor: "消费者",
      title: "Scan and save",
      zhTitle: "扫码与保存",
      body: "Scan the QR code and save the offer for a later in-store visit.",
      zhBody: "扫描二维码，将优惠保存下来，用于之后的到店消费。",
    },
    {
      actor: "Merchant",
      zhActor: "商家",
      title: "Review performance",
      zhTitle: "查看效果",
      body: "Use the dashboard to understand campaign activity and results.",
      zhBody: "通过看板理解广告计划的活动与结果。",
    },
  ],
  caseStudy: [
    {
      heading: "The starting question",
      zhHeading: "最初的问题",
      body: "How could an existing home-internet gateway screen become more useful? The team explored a local advertising service that could connect small businesses with nearby households, while considering the screen's constraints and the operational work required.",
      zhBody:
        "已有的家庭网关屏幕，如何产生更多使用价值？团队探索将本地中小商家与附近家庭连接起来的广告服务，同时考虑屏幕本身的限制与运营成本。",
    },
    {
      heading: "Research and reframing",
      zhHeading: "调研与方向收敛",
      body: "The project log documents user-interview work, market analysis, and conversations with the sponsor, T-Mobile Tuesdays, and the T-Ads team. The direction developed from content on a small screen toward a manageable advertising pipeline and a clearer merchant-facing experience.",
      zhBody:
        "项目记录涵盖用户访谈、市场分析，以及与合作方、T-Mobile Tuesdays 和 T-Ads 团队的讨论。设计方向从小屏幕上的内容，逐步发展为易于管理的广告链路与更清晰的商家体验。",
    },
    {
      heading: "My contribution",
      zhHeading: "我的贡献",
      body: "I was responsible for UI/UX design and user-flow mapping within the student team. The subsystem plan also names my area as Bidding UX & Merchant Dashboard: connecting merchant inputs such as budget, time slot, ZIP code, and creative assets to understandable results and visual feedback.",
      zhBody:
        "我在学生团队中负责 UI/UX 设计与用户流程梳理。子系统分工还明确记录了我负责 Bidding UX & Merchant Dashboard：把预算、时段、邮编和创意素材等商家输入，连接到容易理解的结果与可视化反馈。",
    },
    {
      heading: "Making a complex process legible",
      zhHeading: "让复杂流程更清楚",
      body: "The design work separated the merchant's creation and campaign tasks from the administrator's review tasks, and made the handoff to the gateway and customer explicit. The dashboard focused on visual feedback so merchants could understand campaign activity beyond raw bidding numbers.",
      zhBody:
        "设计将商家的广告创作与投放任务、管理员的审核任务，以及网关与消费者的后续环节分开梳理。看板强调可视化反馈，帮助商家理解广告计划，而不只面对原始竞价数字。",
    },
    {
      heading: "Iteration and validation",
      zhHeading: "迭代与验证",
      body: "Winter records include end-to-end validation, post-integration usability reviews, and revisions to the homepage and ad generator. The documented February 2026 revision PRD and final review materials show the work continuing beyond the early standalone generator.",
      zhBody:
        "冬季记录包含端到端验证、集成后的可用性评审，以及首页与广告生成器的修改。2026 年 2 月的修订 PRD 和最终评审材料表明，项目持续迭代到了早期独立生成器之后的集成阶段。",
    },
    {
      heading: "The final delivery",
      zhHeading: "最终交付",
      body: "The final demo presents a complete prototype journey: merchant registration, poster and QR-code creation, campaign targeting and budgeting, administrator review, gateway delivery, customer coupon saving, and merchant monitoring. The project was handed over with final slides, a demo video, and a codebase.",
      zhBody:
        "最终演示串联了完整原型路径：商家注册、海报与二维码创作、投放设置、管理员审核、网关展示、消费者保存优惠券，以及商家监测。交付材料包括最终汇报、演示视频和代码库；原型界面的演示数值不作为实际商业效果。",
    },
  ],
};
