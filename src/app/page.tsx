"use client";

import React, { useState } from "react";

type Lang = "ar" | "en" | "zh";
type SideType = "saudi" | "china";

const SHEET_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbxM4PxcvFMw5zQA0vauvc1cgr-g7ejBR_ToBbAICYqO3ZSnPh1kiLNwsVl82WMadtuAZA/exec";

const content = {
  ar: {
    dir: "rtl" as const,
    nav: {
      overview: "عن المنصة",
      tracks: "مسارات التعاون",
      process: "منهجية 8-8-8-8",
      apply: "بدء التقديم",
    },
    badge: "نموذج الحوكمة 8-8-8-8 • إطار زمني مستهدف 88 يوماً",
    heroTitle: "INDOVA — الجسر الذكي لنقل المعرفة الصناعية وتوطين التصنيع",
    heroSub:
      "نربط المستثمرين والمصانع في المملكة العربية السعودية بنخبة المصانع ومزودي التقنية في الصين عبر 4 مراحل منظمة، مع حجب بيانات الهوية بالكامل حتى اجتياز بوابة الموافقة المزدوجة.",
    ctaPrimary: "ابدأ التقديم عبر بوابة الدخول — $8",
    ctaSecondary: "استكشف مسارات التعاون",
    stats: [
      { value: "3", label: "مسارات توطين متخصصة" },
      { value: "88", label: "يوماً إطار زمني مستهدف" },
      { value: "100%", label: "سرية وحجب للهوية قبل التوافق" },
      { value: "4", label: "بوابات تحقق واعتماد" },
    ],
    tracksTitle: "مسارات التعاون الصناعي",
    tracksSub: "حلول مصممة لنقل التقنية وبناء القدرات الإنتاجية المحلية بكفاءة عالية",
    tracks: [
      {
        code: "IKT",
        title: "نقل المعرفة الصناعية",
        desc: "نقل التراخيص الفنية، أسرار التشغيل، وتدريب الكوادر الهندسية لتأسيس خطوط إنتاج محلية بمعايير عالمية.",
      },
      {
        code: "IJV",
        title: "المشاريع الصناعية المشتركة",
        desc: "تأسيس شراكات استراتيجية متوازنة تجمع رأس المال والسوق السعودي مع الخبرة التصنيعية والتقنية الصينية.",
      },
      {
        code: "PLS",
        title: "توريد وتشغيل خطوط الإنتاج",
        desc: "تصميم وتوريد وتركيب خطوط الإنتاج المتكاملة مع ضمان التشغيل ونقل المعرفة التشغيلية للمصنع.",
      },
    ],
    stagesTitle: "منهجية العمل — البوابات الأربع (8-8-8-8)",
    stagesSub: "مسار منضبط يضمن الجدية ويحمي حقوق الطرفين في كل مرحلة",
    stages: [
      {
        step: "01",
        fee: "$8",
        title: "بوابة الدخول",
        desc: "تفعيل الملف الصناعي وتحديد المتطلبات الفنية وبدء عد الإطار الزمني المستهدف (88 يوماً).",
      },
      {
        step: "02",
        fee: "$80",
        title: "التأهيل والاعتماد",
        desc: "فحص الوثائق والقدرات الفنية والمالية ضمن أول 8 أيام ومنح شارة الطرف الموثق.",
      },
      {
        step: "03",
        fee: "$800",
        title: "المطابقة الذكية",
        desc: "تحليل التوافق الفني، ملف المطابقة المجهول، وتوصيات الفجوات قبل بوابة الموافقة المزدوجة.",
      },
      {
        step: "04",
        fee: "$8,000",
        title: "الإغلاق والتنفيذ",
        desc: "اجتماع كشف الهويات، زيارة ميدانية لمدة 5 ليالٍ (بدون طيران)، ترجمة فنية، وتنسيق قانوني للعقود.",
      },
    ],
    applyTitle: "انضم إلى منظومة INDOVA الصناعية",
    applySub: "اختر صفة الجهة المتقدمة لبدء إجراءات التأهيل والمطابقة",
    saudiPartner: "مستثمر أو مصنع سعودي",
    saudiDesc: "تبحث عن شريك تقني، نقل معرفة صناعية، أو خط إنتاج متكامل للتوطين في المملكة.",
    chinaPartner: "مصنع أو مزود تقنية صيني",
    chinaDesc: "تمتلك تقنية صناعية معتمدة وترغب في التوسع في السوق السعودي عبر شراكة موثوقة.",
    applyBtn: "فتح نموذج التقديم",
    modal: {
      title: "تسجيل المعلومات الأولية (الخطوة 1)",
      subtitle: "أدخل البيانات الأساسية فقط لفتح ملفك المبدئي ومراجعته قبل الانتقال للمرحلة الثانية.",
      sideSaudi: "مستثمر / مصنع سعودي",
      sideChina: "مصنع / مزود تقنية صيني",
      nameLabel: "الاسم الكامل / الصفة",
      namePlaceholder: "مثال: م. خالد المنصور — مدير التطوير الصناعي",
      companyLabel: "اسم المنشأة أو الجهة",
      companyPlaceholder: "مثال: شركة الصناعات المتقدمة",
      contactLabel: "البريد الإلكتروني أو رقم التواصل / WeChat",
      contactPlaceholder: "name@company.com أو +966...",
      trackLabel: "المسار الرئيسي",
      trackOptions: [
        { value: "IKT", label: "IKT — نقل المعرفة الصناعية" },
        { value: "IJV", label: "IJV — المشاريع الصناعية المشتركة" },
        { value: "PLS", label: "PLS — توريد وتشغيل خطوط الإنتاج" },
      ],
      summaryLabel: "نبذة مختصرة عن الاحتياج أو العرض التقني",
      summaryPlaceholder: "اذكر بإيجاز نوع المنتج أو التقنية أو خط الإنتاج المطلوب...",
      submitBtn: "تسجيل المعلومات وإرسالها",
      submittingBtn: "جاري التسجيل...",
      submittedTitle: "تم تسجيل معلوماتك الأولية بنجاح",
      submittedDesc:
        "تم تسجيل ملفك في سجل المنصة برقم مرجعي للمراجعة الأولية، وسيتم التواصل معك بعد اعتماد الانتقال للمرحلة الثانية.",
      refLabel: "الرقم المرجعي للطلب",
      closeBtn: "إغلاق",
    },
    footer: "INDOVA — منصة نقل المعرفة الصناعية وتوطين التصنيع • جميع الحقوق محفوظة © 2026",
  },
  en: {
    dir: "ltr" as const,
    nav: {
      overview: "Overview",
      tracks: "Cooperation Tracks",
      process: "8-8-8-8 Model",
      apply: "Apply Now",
    },
    badge: "8-8-8-8 Governance Model • 88-Day Target Framework",
    heroTitle: "INDOVA — Smart Bridge for Industrial Knowledge Transfer & Localization",
    heroSub:
      "Connecting Saudi investors and manufacturers with vetted Chinese technology providers through 4 structured gates, keeping identities fully masked until mutual approval.",
    ctaPrimary: "Start via Entry Gate — $8",
    ctaSecondary: "Explore Tracks",
    stats: [
      { value: "3", label: "Localization Tracks" },
      { value: "88", label: "Days Target Timeline" },
      { value: "100%", label: "Pre-Approval Anonymity" },
      { value: "4", label: "Verification Gates" },
    ],
    tracksTitle: "Industrial Cooperation Tracks",
    tracksSub: "Structured pathways to transfer manufacturing know-how and localize production",
    tracks: [
      {
        code: "IKT",
        title: "Industrial Knowledge Transfer",
        desc: "Technical licensing, operational know-how transfer, and engineering training to establish local capabilities.",
      },
      {
        code: "IJV",
        title: "Industrial Joint Ventures",
        desc: "Balanced strategic partnerships combining Saudi market access and capital with Chinese manufacturing expertise.",
      },
      {
        code: "PLS",
        title: "Production Line Sales",
        desc: "End-to-end engineering, supply, installation, and commissioning of turnkey industrial production lines.",
      },
    ],
    stagesTitle: "The 4-Gate Methodology (8-8-8-8)",
    stagesSub: "A disciplined workflow ensuring mutual readiness and IP protection",
    stages: [
      {
        step: "01",
        fee: "$8",
        title: "Entry Gate",
        desc: "Profile activation, technical scoping, and initiation of the 88-day target timeline.",
      },
      {
        step: "02",
        fee: "$80",
        title: "Vetting & Accreditation",
        desc: "Document and capability audit within the first 8 days to grant Verified Partner status.",
      },
      {
        step: "03",
        fee: "$800",
        title: "Smart Matching",
        desc: "Weighted compatibility scoring, blind match dossier, and gap analysis prior to mutual consent.",
      },
      {
        step: "04",
        fee: "$8,000",
        title: "Closing & Execution",
        desc: "Identity reveal meeting, 5-night hosted delegation stay (excl. flights), technical translation, and legal coordination.",
      },
    ],
    applyTitle: "Join the INDOVA Industrial Ecosystem",
    applySub: "Select your entity profile to initiate vetting and matching",
    saudiPartner: "Saudi Investor or Manufacturer",
    saudiDesc: "Seeking technology partners, industrial know-how transfer, or turnkey production lines for localization.",
    chinaPartner: "Chinese Manufacturer or Tech Provider",
    chinaDesc: "Offering proven industrial technology and seeking structured expansion into the Saudi market.",
    applyBtn: "Start Application",
    modal: {
      title: "Initial Information Registration (Step 1)",
      subtitle: "Submit basic details to open your preliminary file for review prior to Stage 2 approval.",
      sideSaudi: "Saudi Investor / Manufacturer",
      sideChina: "Chinese Manufacturer / Tech Provider",
      nameLabel: "Full Name & Role",
      namePlaceholder: "e.g., Khalid Al-Mansoor — Industrial Development Lead",
      companyLabel: "Organization / Entity Name",
      companyPlaceholder: "e.g., Advanced Industries Co.",
      contactLabel: "Email or Phone / WeChat",
      contactPlaceholder: "name@company.com or +966...",
      trackLabel: "Primary Track",
      trackOptions: [
        { value: "IKT", label: "IKT — Industrial Knowledge Transfer" },
        { value: "IJV", label: "IJV — Industrial Joint Ventures" },
        { value: "PLS", label: "PLS — Production Line Sales" },
      ],
      summaryLabel: "Brief Summary of Requirement or Technology",
      summaryPlaceholder: "Briefly describe the product, technology, or production line...",
      submitBtn: "Submit Initial Information",
      submittingBtn: "Submitting...",
      submittedTitle: "Initial Information Recorded",
      submittedDesc:
        "Your preliminary record has been saved with a reference ID for review before Stage 2 approval.",
      refLabel: "Reference ID",
      closeBtn: "Close",
    },
    footer: "INDOVA — Industrial Knowledge Transfer & Localization Platform • © 2026",
  },
  zh: {
    dir: "ltr" as const,
    nav: {
      overview: "平台概览",
      tracks: "合作模式",
      process: "8-8-8-8 机制",
      apply: "立即申请",
    },
    badge: "8-8-8-8 治理模型 • 88天目标周期框架",
    heroTitle: "INDOVA — 中沙工业知识转移与本地化制造智能桥梁",
    heroSub:
      "通过四阶段结构化机制连接沙特投资者与优质中国制造及技术企业，在双方正式确认匹配前全程保护商业身份隐私。",
    ctaPrimary: "开启准入通道 — $8",
    ctaSecondary: "了解合作模式",
    stats: [
      { value: "3", label: "大核心合作路径" },
      { value: "88", label: "天目标推进周期" },
      { value: "100%", label: "双向确认前身份保密" },
      { value: "4", label: "道严格审核关卡" },
    ],
    tracksTitle: "三大工业合作路径",
    tracksSub: "专为技术转移与沙特本地化产能建设打造的结构化方案",
    tracks: [
      {
        code: "IKT",
        title: "工业知识与技术转移",
        desc: "提供技术授权、工艺诀窍转移及工程团队培训，助力沙特建立高标准本地化生产能力。",
      },
      {
        code: "IJV",
        title: "工业合资企业",
        desc: "整合沙特资本与市场准入优势及中国成熟制造技术，建立长期稳健的合资工厂。",
      },
      {
        code: "PLS",
        title: "整套生产线输出",
        desc: "提供交钥匙生产线的定制设计、设备供应、安装调试及全流程运营指导。",
      },
    ],
    stagesTitle: "四阶段推进机制 (8-8-8-8)",
    stagesSub: "严谨透明的筛选流程，保障双方权益与合作效率",
    stages: [
      {
        step: "01",
        fee: "$8",
        title: "准入通道",
        desc: "激活企业档案、明确技术需求，正式启动88天目标推进周期。",
      },
      {
        step: "02",
        fee: "$80",
        title: "资质审核与认证",
        desc: "在首个8天内完成资质与产能核验，授予认证合作伙伴标识。",
      },
      {
        step: "03",
        fee: "$800",
        title: "智能精准匹配",
        desc: "基于多维权重模型生成匿名匹配报告与差距评估，待双方确认意向。",
      },
      {
        step: "04",
        fee: "$8,000",
        title: "签约与落地执行",
        desc: "身份披露会议、5晚商务接待（不含机票）、专业技术翻译及法律合同协调。",
      },
    ],
    applyTitle: "加入 INDOVA 工业合作生态",
    applySub: "选择您的企业身份以启动资质审核与匹配流程",
    saudiPartner: "沙特投资者 / 制造企业",
    saudiDesc: "寻求技术合作伙伴、工业知识转移或交钥匙生产线以实现沙特本地化生产。",
    chinaPartner: "中国制造企业 / 技术供应商",
    chinaDesc: "拥有成熟工业技术与产线能力，希望通过规范机制拓展沙特市场。",
    applyBtn: "进入申请通道",
    modal: {
      title: "初步信息登记（第1步）",
      subtitle: "仅填写基础信息以建立初步档案，审核通过后方可进入第二阶段。",
      sideSaudi: "沙特投资者 / 制造企业",
      sideChina: "中国制造企业 / 技术供应商",
      nameLabel: "姓名与职务",
      namePlaceholder: "例如：某某 — 工业发展负责人",
      companyLabel: "企业或机构名称",
      companyPlaceholder: "例如：某某工业有限公司",
      contactLabel: "电子邮箱 / 电话 / 微信",
      contactPlaceholder: "name@company.com 或 WeChat ID",
      trackLabel: "主要合作路径",
      trackOptions: [
        { value: "IKT", label: "IKT — 工业知识与技术转移" },
        { value: "IJV", label: "IJV — 工业合资企业" },
        { value: "PLS", label: "PLS — 整套生产线输出" },
      ],
      summaryLabel: "需求或技术方案简述",
      summaryPlaceholder: "简要说明产品、技术或生产线需求...",
      submitBtn: "提交初步信息",
      submittingBtn: "正在提交...",
      submittedTitle: "初步信息已登记",
      submittedDesc: "已生成初步申请编号并保存供审核，进入第二阶段前将由专人联系确认。",
      refLabel: "申请编号",
      closeBtn: "关闭",
    },
    footer: "INDOVA — 工业知识转移与本地化制造平台 • © 2026",
  },
};

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("ar");
  const t = content[lang];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [side, setSide] = useState<SideType>("saudi");
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [contact, setContact] = useState("");
  const [trackCode, setTrackCode] = useState("IKT");
  const [summary, setSummary] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const openModalWithSide = (selectedSide: SideType) => {
    setSide(selectedSide);
    setSubmittedRef(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    const refId = `IND-${Math.floor(100000 + Math.random() * 900000)}`;

    const payload = {
      refId,
      side,
      track: trackCode,
      fullName,
      companyName,
      contact,
      summary,
    };

    try {
      await fetch(SHEET_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      setSubmittedRef(refId);
      setFullName("");
      setCompanyName("");
      setContact("");
      setSummary("");
    } catch {
      const subject = encodeURIComponent(`INDOVA Stage 1 Registration [${refId}] - ${side.toUpperCase()}`);
      const body = encodeURIComponent(
        `Reference ID: ${refId}\nStatus: NEW_INFO (Pending Stage 2 Approval)\nSide: ${side}\nTrack: ${trackCode}\nName/Role: ${fullName}\nEntity: ${companyName}\nContact: ${contact}\nSummary: ${summary}`
      );
      window.location.href = `mailto:info@indovasa.com?subject=${subject}&body=${body}`;
      setSubmittedRef(refId);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div dir={t.dir} className="min-h-screen bg-[#F4F7F6] text-[#0A192F] font-sans">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 bg-[#0A192F] border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg
              width="38"
              height="38"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              <rect x="4" y="4" width="14" height="14" rx="2" stroke="#C58B38" strokeWidth="2.5" />
              <rect x="22" y="22" width="14" height="14" rx="2" stroke="#0C5A3E" strokeWidth="2.5" />
              <path d="M18 11H29V22" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M22 29H11V18" stroke="#C58B38" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <div>
              <span className="text-xl font-bold tracking-wider block leading-none text-white">INDOVA</span>
              <span className="text-[11px] text-[#C58B38] tracking-widest uppercase">
                Industrial Knowledge Transfer
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-200">
            <a href="#overview" className="hover:text-[#C58B38] transition">
              {t.nav.overview}
            </a>
            <a href="#tracks" className="hover:text-[#C58B38] transition">
              {t.nav.tracks}
            </a>
            <a href="#process" className="hover:text-[#C58B38] transition">
              {t.nav.process}
            </a>
            <a href="#apply" className="hover:text-[#C58B38] transition">
              {t.nav.apply}
            </a>
          </nav>

          <div className="flex items-center gap-1 bg-[#0D233A] p-1 rounded-lg border border-white/10">
            {(["ar", "en", "zh"] as Lang[]).map((code) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                  lang === code
                    ? "bg-[#C58B38] text-[#0A192F]"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                {code === "ar" ? "عربي" : code === "en" ? "EN" : "中文"}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="overview"
        className="relative bg-gradient-to-br from-[#0A192F] via-[#0D233A] to-[#0C5A3E] text-white py-16 sm:py-24 lg:py-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-[#C58B38]/20 text-[#F3C884] border border-[#C58B38]/40 mb-6">
              {t.badge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-6 text-white">
              {t.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-10">
              {t.heroSub}
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => openModalWithSide("saudi")}
                className="px-7 py-3.5 rounded-lg bg-[#C58B38] hover:bg-[#B0782E] text-[#0A192F] font-bold text-sm transition shadow-lg"
              >
                {t.ctaPrimary}
              </button>
              <a
                href="#tracks"
                className="px-7 py-3.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold text-sm transition"
              >
                {t.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14 pt-10 border-t border-white/15">
            {t.stats.map((stat, idx) => (
              <div key={idx} className="bg-[#0A192F]/55 rounded-xl p-5 border border-white/15">
                <div className="text-3xl font-extrabold text-[#F3C884] mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm text-slate-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cooperation Tracks */}
      <section id="tracks" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F] mb-3">{t.tracksTitle}</h2>
          <p className="text-slate-700 text-sm sm:text-base">{t.tracksSub}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {t.tracks.map((track) => (
            <div
              key={track.code}
              className="bg-white rounded-2xl p-7 shadow-sm border border-slate-200 hover:border-[#0C5A3E] transition flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center justify-center px-3 py-1 rounded-md bg-[#0C5A3E]/15 text-[#0C5A3E] font-bold text-xs tracking-wider mb-5">
                  {track.code}
                </div>
                <h3 className="text-xl font-bold text-[#0A192F] mb-3">{track.title}</h3>
                <p className="text-slate-700 text-sm leading-relaxed">{track.desc}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0C5A3E]">
                <span>INDOVA Framework</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8-8-8-8 Process Gates */}
      <section id="process" className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F] mb-3">{t.stagesTitle}</h2>
            <p className="text-slate-700 text-sm sm:text-base">{t.stagesSub}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.stages.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl p-6 bg-[#F4F7F6] border border-slate-200 relative"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold px-2.5 py-1 rounded bg-[#0A192F] text-white">
                    GATE {stage.step}
                  </span>
                  <span className="text-lg font-extrabold text-[#A87224]">{stage.fee}</span>
                </div>
                <h3 className="text-lg font-bold text-[#0A192F] mb-2">{stage.title}</h3>
                <p className="text-slate-700 text-sm leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Application Portal */}
      <section id="apply" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F] mb-3">{t.applyTitle}</h2>
          <p className="text-slate-700 text-sm sm:text-base">{t.applySub}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Saudi Side */}
          <div className="bg-[#0A192F] text-white rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-[#F3C884] uppercase tracking-wider">
                KSA • Localization Partner
              </span>
              <h3 className="text-2xl font-bold mt-2 mb-3 text-white">{t.saudiPartner}</h3>
              <p className="text-slate-200 text-sm leading-relaxed mb-8">{t.saudiDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => openModalWithSide("saudi")}
              className="inline-block text-center w-full py-3.5 rounded-lg bg-[#C58B38] hover:bg-[#B0782E] text-[#0A192F] font-bold text-sm transition"
            >
              {t.applyBtn}
            </button>
          </div>

          {/* Chinese Side */}
          <div className="bg-[#0C5A3E] text-white rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-[#F3C884] uppercase tracking-wider">
                China • Industrial Tech Provider
              </span>
              <h3 className="text-2xl font-bold mt-2 mb-3 text-white">{t.chinaPartner}</h3>
              <p className="text-slate-100 text-sm leading-relaxed mb-8">{t.chinaDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => openModalWithSide("china")}
              className="inline-block text-center w-full py-3.5 rounded-lg bg-white hover:bg-slate-100 text-[#0A192F] font-bold text-sm transition"
            >
              {t.applyBtn}
            </button>
          </div>
        </div>
      </section>

      {/* Step 1 Initial Information Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0A192F]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-[#0A192F] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            {submittedRef ? (
              <div className="space-y-5 text-center py-4">
                <div className="w-12 h-12 rounded-full bg-[#0C5A3E]/15 text-[#0C5A3E] flex items-center justify-center mx-auto text-xl font-bold">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-[#0A192F]">{t.modal.submittedTitle}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{t.modal.submittedDesc}</p>
                <div className="bg-[#F4F7F6] border border-slate-200 rounded-xl p-4">
                  <div className="text-xs text-slate-600 mb-1">{t.modal.refLabel}</div>
                  <div className="text-lg font-extrabold text-[#0A192F] tracking-wider">
                    {submittedRef}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-full py-3 rounded-lg bg-[#0A192F] text-white font-semibold text-sm hover:bg-[#0D233A] transition"
                >
                  {t.modal.closeBtn}
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <h3 className="text-xl font-bold text-[#0A192F]">{t.modal.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">{t.modal.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="text-slate-500 hover:text-[#0A192F] text-lg font-bold px-2"
                    aria-label="Close"
                  >
                    ✕
                  </button>
                </div>

                {/* Side Toggle */}
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F4F7F6] border border-slate-200 mb-5">
                  <button
                    type="button"
                    onClick={() => setSide("saudi")}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition ${
                      side === "saudi"
                        ? "bg-[#0A192F] text-white"
                        : "text-slate-700 hover:text-[#0A192F]"
                    }`}
                  >
                    {t.modal.sideSaudi}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSide("china")}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition ${
                      side === "china"
                        ? "bg-[#0C5A3E] text-white"
                        : "text-slate-700 hover:text-[#0A192F]"
                    }`}
                  >
                    {t.modal.sideChina}
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0A192F] mb-1.5">
                      {t.modal.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.modal.namePlaceholder}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0A192F] focus:outline-none focus:border-[#0C5A3E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0A192F] mb-1.5">
                      {t.modal.companyLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder={t.modal.companyPlaceholder}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0A192F] focus:outline-none focus:border-[#0C5A3E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0A192F] mb-1.5">
                      {t.modal.contactLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={t.modal.contactPlaceholder}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0A192F] focus:outline-none focus:border-[#0C5A3E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0A192F] mb-1.5">
                      {t.modal.trackLabel}
                    </label>
                    <select
                      value={trackCode}
                      onChange={(e) => setTrackCode(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0A192F] bg-white focus:outline-none focus:border-[#0C5A3E]"
                    >
                      {t.modal.trackOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0A192F] mb-1.5">
                      {t.modal.summaryLabel}
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder={t.modal.summaryPlaceholder}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0A192F] focus:outline-none focus:border-[#0C5A3E]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-lg bg-[#C58B38] hover:bg-[#B0782E] disabled:opacity-60 text-[#0A192F] font-bold text-sm transition"
                  >
                    {isSubmitting ? t.modal.submittingBtn : t.modal.submitBtn}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#0A192F] text-slate-300 py-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>{t.footer}</p>
          <div className="flex items-center gap-6">
            <a href="mailto:info@indovasa.com" className="hover:text-[#C58B38] transition">
              info@indovasa.com
            </a>
            <span>www.indovasa.com</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
