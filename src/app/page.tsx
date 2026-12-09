"use client";

import React, { useState } from "react";

type Lang = "ar" | "en" | "zh";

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
    footer: "INDOVA — 工业知识转移与本地化制造平台 • © 2026",
  },
};

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("ar");
  const t = content[lang];

  return (
    <div dir={t.dir} className="min-h-screen bg-[#F4F7F6] text-[#0A192F] font-sans">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 bg-[#0A192F]/95 backdrop-blur border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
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
              <span className="text-xl font-bold tracking-wider block leading-none">INDOVA</span>
              <span className="text-[11px] text-[#C58B38] tracking-widest uppercase">
                Industrial Knowledge Transfer
              </span>
            </div>
          </div>

          {/* Navigation Links */}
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

          {/* Language Switcher */}
          <div className="flex items-center gap-1 bg-[#0D233A] p-1 rounded-lg border border-white/10">
            {(["ar", "en", "zh"] as Lang[]).map((code) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                  lang === code
                    ? "bg-[#C58B38] text-[#0A192F]"
                    : "text-slate-300 hover:text-white"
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
        className="relative bg-gradient-to-br from-[#0A192F] via-[#0D233A] to-[#0B4F37] text-white py-20 lg:py-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-[#C58B38]/20 text-[#C58B38] border border-[#C58B38]/40 mb-6">
              {t.badge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-6">
              {t.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-10">
              {t.heroSub}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#apply"
                className="px-7 py-3.5 rounded-lg bg-[#C58B38] hover:bg-[#B0782E] text-[#0A192F] font-bold text-sm transition shadow-lg"
              >
                {t.ctaPrimary}
              </a>
              <a
                href="#tracks"
                className="px-7 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition"
              >
                {t.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-10 border-t border-white/15">
            {t.stats.map((stat, idx) => (
              <div key={idx} className="bg-white/5 rounded-xl p-5 border border-white/10">
                <div className="text-3xl font-extrabold text-[#C58B38] mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cooperation Tracks */}
      <section id="tracks" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F] mb-3">{t.tracksTitle}</h2>
          <p className="text-slate-600 text-sm sm:text-base">{t.tracksSub}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {t.tracks.map((track) => (
            <div
              key={track.code}
              className="bg-white rounded-2xl p-7 shadow-sm border border-slate-200/80 hover:border-[#0C5A3E] transition flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center justify-center px-3 py-1 rounded-md bg-[#0C5A3E]/10 text-[#0C5A3E] font-bold text-xs tracking-wider mb-5">
                  {track.code}
                </div>
                <h3 className="text-xl font-bold text-[#0A192F] mb-3">{track.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{track.desc}</p>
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
      <section id="process" className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F] mb-3">{t.stagesTitle}</h2>
            <p className="text-slate-600 text-sm sm:text-base">{t.stagesSub}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.stages.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl p-6 bg-[#F4F7F6] border border-slate-200/90 relative"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold px-2.5 py-1 rounded bg-[#0A192F] text-white">
                    GATE {stage.step}
                  </span>
                  <span className="text-lg font-extrabold text-[#C58B38]">{stage.fee}</span>
                </div>
                <h3 className="text-lg font-bold text-[#0A192F] mb-2">{stage.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Application Portal */}
      <section id="apply" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F] mb-3">{t.applyTitle}</h2>
          <p className="text-slate-600 text-sm sm:text-base">{t.applySub}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Saudi Side */}
          <div className="bg-[#0A192F] text-white rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-[#C58B38] uppercase tracking-wider">
                KSA • Localization Partner
              </span>
              <h3 className="text-2xl font-bold mt-2 mb-3">{t.saudiPartner}</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-8">{t.saudiDesc}</p>
            </div>
            <a
              href="mailto:info@indovasa.com?subject=Saudi%20Partner%20Application"
              className="inline-block text-center w-full py-3.5 rounded-lg bg-[#C58B38] hover:bg-[#B0782E] text-[#0A192F] font-bold text-sm transition"
            >
              {t.applyBtn}
            </a>
          </div>

          {/* Chinese Side */}
          <div className="bg-[#0C5A3E] text-white rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-[#C58B38] uppercase tracking-wider">
                China • Industrial Tech Provider
              </span>
              <h3 className="text-2xl font-bold mt-2 mb-3">{t.chinaPartner}</h3>
              <p className="text-slate-100 text-sm leading-relaxed mb-8">{t.chinaDesc}</p>
            </div>
            <a
              href="mailto:info@indovasa.com?subject=Chinese%20Manufacturer%20Application"
              className="inline-block text-center w-full py-3.5 rounded-lg bg-white hover:bg-slate-100 text-[#0A192F] font-bold text-sm transition"
            >
              {t.applyBtn}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A192F] text-slate-400 py-10 border-t border-white/10">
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
