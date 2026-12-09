// === START OF INDOVA ===
"use client";

import React, { useMemo, useState } from "react";

type ViewMode = "landing" | "client" | "admin";
type Lang = "ar" | "en" | "zh";
type PartySide = "SA" | "CN";
type SectorKey = "MODERN_CONSTRUCTION" | "CLEAN_ENERGY_WATER" | "PACKAGING_FOOD_TECH";
type StageKey = "ENTRY_GATE" | "VERIFICATION_VETTING" | "SMART_MATCH" | "DEAL_EXECUTION";
type GateStatusKey = "BLIND_VIEWED" | "SA_APPROVED" | "CN_APPROVED" | "MUTUAL_CONFIRMED";
type SafeguardKey = "NONE" | "REASSIGNED_MATCH" | "CREDIT_HELD" | "REFUND_ISSUED";

const STAGES = [
  {
    id: 1 as const,
    feeUsd: 8,
    title: { ar: "بوابة الدخول", en: "Entry Gate", zh: "准入启动" },
    summary: {
      ar: "تفعيل الملف وبدء عدّ الإطار الزمني المستهدف (88 يوماً).",
      en: "Activate profile and start the 88-day target cycle.",
      zh: "激活档案并启动 88 天目标周期。",
    },
    cta: { ar: "دفع وتفعيل — $8", en: "Pay & Activate — $8", zh: "支付并激活 — $8" },
  },
  {
    id: 2 as const,
    feeUsd: 80,
    title: { ar: "التأهيل والاعتماد", en: "Verification & Vetting", zh: "资质核验" },
    summary: {
      ar: "فحص الوثائق والاعتمادات (ضمن أول 8 أيام مستهدفة) ومنح شارة الطرف الموثّق.",
      en: "Document & compliance audit (targeted within first 8 days) for Verified Entity status.",
      zh: "开展资质与合规审核（目标于前 8 天内完成）并授予已认证主体标识。",
    },
    cta: { ar: "بدء التأهيل — $80", en: "Start Vetting — $80", zh: "开启核验 — $80" },
  },
  {
    id: 3 as const,
    feeUsd: 800,
    title: { ar: "المطابقة الذكية", en: "Smart Match", zh: "智能匹配" },
    summary: {
      ar: "حساب WSM، ملف التطابق المجهول، وتوصيات الفجوات قبل بوابة الموافقة المزدوجة (8 أيام).",
      en: "WSM scoring, Blind Match Profile & gap analysis prior to the 8-day Mutual Gate.",
      zh: "WSM 匹配评估、匿名匹配档案及 8 天双向确认前的差距建议。",
    },
    cta: { ar: "تفعيل المطابقة — $800", en: "Unlock Smart Match — $800", zh: "开启智能匹配 — $800" },
  },
  {
    id: 4 as const,
    feeUsd: 8000,
    title: { ar: "الإغلاق والتنفيذ", en: "Deal Execution", zh: "签约落地" },
    summary: {
      ar: "اجتماع كشف الهويات، إقامة 5 ليالٍ (بدون طيران)، ترجمة، وتنسيق قانوني للعقود.",
      en: "Identity disclosure call, 5-night stay (airfare excluded), translation & legal contract support.",
      zh: "身份公开对接会、5 晚酒店住宿（不含机票）、专业翻译及合同法务协调。",
    },
    cta: { ar: "إتمام الإغلاق — $8,000", en: "Execute Stage — $8,000", zh: "完成签约落地 — $8,000" },
  },
];

const SECTORS: Record<SectorKey, Record<Lang, string>> = {
  MODERN_CONSTRUCTION: {
    ar: "تقنيات البناء الحديث ومواد البناء المستدامة",
    en: "Modern Construction & Sustainable Building Materials",
    zh: "现代建筑技术与可持续建材",
  },
  CLEAN_ENERGY_WATER: {
    ar: "حلول الطاقة النظيفة وتقنيات الاستدامة والمياه",
    en: "Clean Energy, Sustainability & Water Tech",
    zh: "清洁能源、可持续发展与水处理技术",
  },
  PACKAGING_FOOD_TECH: {
    ar: "التعبئة والتغليف الصناعي وتقنيات التصنيع الغذائي",
    en: "Industrial Packaging & Food Processing Tech",
    zh: "工业包装与食品加工生产线技术",
  },
};

export default function IndovaAllInOnePreview() {
  const [viewMode, setViewMode] = useState<ViewMode>("landing");
  const [lang, setLang] = useState<Lang>("ar");
  const isRtl = lang === "ar";

  const [clientTab, setClientTab] = useState<"onboarding" | "dashboard">("onboarding");
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [side, setSide] = useState<PartySide>("SA");
  const [sector, setSector] = useState<SectorKey>("PACKAGING_FOOD_TECH");
  const [cooperationModel, setCooperationModel] = useState("نقل معرفة وتوطين خط إنتاج");
  const [capexRange, setCapexRange] = useState("$500,000 – $1,000,000");
  const [timeline, setTimeline] = useState("3–6 أشهر");
  const [legalName, setLegalName] = useState("");
  const [regNumber, setRegNumber] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [unlockedStage, setUnlockedStage] = useState<number>(1);
  const [paidStages, setPaidStages] = useState<number[]>([1]);
  const [mutualGateConfirmed, setMutualGateConfirmed] = useState(false);
  const [safeguardChoice, setSafeguardChoice] = useState<"REASSIGN" | "HOLD" | "REFUND">("REASSIGN");

  const [cases, setCases] = useState([
    {
      id: "case-1",
      matchCode: "IND-MATCH-2026-014",
      sector: "PACKAGING_FOOD_TECH" as SectorKey,
      saudiEntity: "مصنع أغذية — المنطقة الغربية (سري)",
      chineseEntity: "مصنع تعبئة — قوانغدونغ (سري)",
      stage: "SMART_MATCH" as StageKey,
      paidAmountUsd: 888,
      daysRemaining88: 64,
      isVerified: true,
      wsmScore: 89.75,
      gapAlert: "C7 (<75): مواءمة SFDA وتعريب واجهة HMI",
      gateStatus: "SA_APPROVED" as GateStatusKey,
      gateDaysRemaining8: 3,
      safeguardAction: "NONE" as SafeguardKey,
    },
    {
      id: "case-2",
      matchCode: "IND-MATCH-2026-019",
      sector: "MODERN_CONSTRUCTION" as SectorKey,
      saudiEntity: "مجموعة تطوير — الرياض (سري)",
      chineseEntity: "وحدات مسبقة الصنع — جيانغسو (سري)",
      stage: "VERIFICATION_VETTING" as StageKey,
      paidAmountUsd: 88,
      daysRemaining88: 79,
      isVerified: false,
      wsmScore: 81.5,
      gapAlert: "C4 (<75): مواءمة الجدول الزمني مع كود البناء SBC",
      gateStatus: "BLIND_VIEWED" as GateStatusKey,
      gateDaysRemaining8: 8,
      safeguardAction: "NONE" as SafeguardKey,
    },
  ]);
  const [selectedCaseId, setSelectedCaseId] = useState("case-1");
  const [c5Score, setC5Score] = useState(95);
  const [c7Score, setC7Score] = useState(72);

  const selectedCase = useMemo(
    () => cases.find((c) => c.id === selectedCaseId) ?? cases[0],
    [cases, selectedCaseId]
  );

  const liveWsm = useMemo(() => {
    const base = 0.15 * 85 + 0.15 * 90 + 0.1 * 88 + 0.1 * 80 + 0.15 * 85;
    return Number((base + 0.2 * c5Score + 0.15 * c7Score).toFixed(2));
  }, [c5Score, c7Score]);

  const totalPaidUsd = useMemo(
    () =>
      paidStages.reduce((sum, id) => {
        const s = STAGES.find((x) => x.id === id);
        return sum + (s ? s.feeUsd : 0);
      }, 0),
    [paidStages]
  );

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <nav className="sticky top-0 z-50 bg-slate-900 text-white px-4 py-3 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-extrabold tracking-wider text-emerald-400 text-lg">INDOVA</span>
            <span className="text-xs text-slate-300 hidden sm:inline">
              {lang === "ar"
                ? "| معاينة المنصة المتكاملة"
                : lang === "en"
                ? "| Platform Live Preview"
                : "| 平台一体化预览"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-slate-800 p-1 rounded-xl text-xs font-semibold">
            <button
              type="button"
              onClick={() => setViewMode("landing")}
              className={`px-3 py-1.5 rounded-lg transition ${
                viewMode === "landing" ? "bg-emerald-600 text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              {lang === "ar" ? "1. الصفحة التعريفية" : lang === "en" ? "1. Landing Page" : "1. 官网首页"}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("client")}
              className={`px-3 py-1.5 rounded-lg transition ${
                viewMode === "client" ? "bg-emerald-600 text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              {lang === "ar" ? "2. التسجيل ولوحة العميل" : lang === "en" ? "2. Client Portal" : "2. 客户控制台"}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("admin")}
              className={`px-3 py-1.5 rounded-lg transition ${
                viewMode === "admin" ? "bg-emerald-600 text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              {lang === "ar" ? "3. لوحة إدارة العمليات" : lang === "en" ? "3. Admin Console" : "3. 运营管理后台"}
            </button>
          </div>

          <div className="inline-flex rounded-lg bg-slate-800 p-1 text-xs">
            {(["ar", "en", "zh"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={`px-2.5 py-1 rounded-md font-semibold ${
                  lang === l ? "bg-white text-slate-900" : "text-slate-300"
                }`}
              >
                {l === "ar" ? "عربي" : l === "en" ? "EN" : "中文"}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {viewMode === "landing" && (
        <main className="max-w-6xl mx-auto px-4 py-12 space-y-12">
          <section className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm text-center space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
              {lang === "ar"
                ? "نموذج 8-8-8-8 · إطار زمني مستهدف 88 يوماً"
                : lang === "en"
                ? "8-8-8-8 Model · 88-Day Target Cycle"
                : "8-8-8-8 模式 · 88 天目标周期"}
            </span>
            <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 leading-tight max-w-4xl mx-auto">
              {lang === "ar"
                ? "INDOVA — الجسر الذكي لنقل المعرفة الصناعية وتوطين التصنيع بين السعودية والصين"
                : lang === "en"
                ? "INDOVA — Smart Bridge for Industrial Knowledge Transfer & Localization Between Saudi Arabia & China"
                : "INDOVA —— 连接沙特与中国的工业知识转移与制造业本土化智能平台"}
            </h1>
            <p className="text-sm md:text-base text-slate-600 max-w-3xl mx-auto leading-relaxed">
              {lang === "ar"
                ? "نربط المستثمرين والمصانع في المملكة العربية السعودية بنخبة المصانع ومزودي التقنية في الصين عبر 4 مراحل منظمة، مع حجب بيانات الهوية بالكامل حتى اجتياز بوابة الموافقة المزدوجة (8 أيام)."
                : lang === "en"
                ? "Connecting Saudi industrial investors and factories with vetted Chinese manufacturers across 4 structured stages, keeping identities strictly protected until the 8-day Mutual Gate is confirmed."
                : "通过清晰的四阶段路径精准连接沙特工业投资者与中国优质制造企业，在双方完成 8 天双向确认前严格保护商业身份。"}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setViewMode("client")}
                className="px-6 py-3.5 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700"
              >
                {lang === "ar"
                  ? "ابدأ عبر بوابة الدخول — $8"
                  : lang === "en"
                  ? "Start at Entry Gate — $8"
                  : "开启准入启动 — $8"}
              </button>
              <button
                type="button"
                onClick={() => setViewMode("admin")}
                className="px-6 py-3.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-100"
              >
                {lang === "ar"
                  ? "معاينة لوحة العمليات"
                  : lang === "en"
                  ? "Preview Admin Console"
                  : "预览运营后台"}
              </button>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {STAGES.map((stg) => (
              <div key={stg.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">0{stg.id}</span>
                  <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold">
                    ${stg.feeUsd.toLocaleString()}
                  </span>
                </div>
                <h3 className="text-base font-bold">{stg.title[lang]}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{stg.summary[lang]}</p>
              </div>
            ))}
          </section>
        </main>
      )}

      {viewMode === "client" && (
        <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs font-semibold text-slate-600">
              {lang === "ar"
                ? `الإطار المستهدف: 88 يوماً · إجمالي المدفوع: $${totalPaidUsd.toLocaleString()}`
                : lang === "en"
                ? `Target Window: 88 Days · Total Paid: $${totalPaidUsd.toLocaleString()}`
                : `目标周期：88 天 · 已累计支付：$${totalPaidUsd.toLocaleString()}`}
            </p>
            <button
              type="button"
              onClick={() => setClientTab(clientTab === "onboarding" ? "dashboard" : "onboarding")}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold border border-slate-300 hover:bg-slate-100"
            >
              {clientTab === "onboarding"
                ? lang === "ar"
                  ? "الانتقال إلى لوحة العميل"
                  : lang === "en"
                  ? "Switch to Client Dashboard"
                  : "切换至客户控制台"
                : lang === "ar"
                ? "العودة لخطوات التسجيل"
                : lang === "en"
                ? "Back to Onboarding"
                : "返回建档步骤"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {STAGES.map((stg) => {
              const isPaid = paidStages.includes(stg.id);
              const isCurrent = unlockedStage === stg.id;
              return (
                <div
                  key={stg.id}
                  className={`rounded-2xl border p-4 ${
                    isCurrent
                      ? "bg-white border-emerald-600 ring-2 ring-emerald-600/15"
                      : isPaid
                      ? "bg-emerald-50/60 border-emerald-200"
                      : "bg-white border-slate-200 opacity-80"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold mb-1">
                    <span>0{stg.id}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
                      ${stg.feeUsd.toLocaleString()}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm">{stg.title[lang]}</h3>
                  <p className="text-xs text-slate-600 mt-1">{stg.summary[lang]}</p>
                </div>
              );
            })}
          </div>

          {clientTab === "onboarding" ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setUnlockedStage(2);
                setClientTab("dashboard");
              }}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm"
            >
              <div className="flex gap-2 text-xs font-bold">
                {[1, 2, 3].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStep(s as 1 | 2 | 3)}
                    className={`px-3 py-1.5 rounded-full ${
                      step === s ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {lang === "ar" ? `خطوة ${s}` : lang === "en" ? `Step ${s}` : `第 ${s} 步`}
                  </button>
                ))}
              </div>

              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSide("SA")}
                      className={`p-4 rounded-xl border text-start text-sm font-bold ${
                        side === "SA" ? "border-emerald-600 bg-emerald-50/60" : "border-slate-200"
                      }`}
                    >
                      {lang === "ar" ? "الطرف السعودي (مستثمر / مصنع)" : lang === "en" ? "Saudi Entity" : "沙特方主体"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSide("CN")}
                      className={`p-4 rounded-xl border text-start text-sm font-bold ${
                        side === "CN" ? "border-emerald-600 bg-emerald-50/60" : "border-slate-200"
                      }`}
                    >
                      {lang === "ar" ? "الطرف الصيني (مصنع / مزود تقنية)" : lang === "en" ? "Chinese Entity" : "中方主体"}
                    </button>
                  </div>
                  <select
                    value={sector}
                    onChange={(e) => setSector(e.target.value as SectorKey)}
                    className="w-full rounded-xl border border-slate-300 p-3 text-sm bg-white"
                  >
                    {(Object.keys(SECTORS) as SectorKey[]).map((k) => (
                      <option key={k} value={k}>
                        {SECTORS[k][lang]}
                      </option>
                    ))}
                  </select>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold"
                    >
                      {lang === "ar" ? "التالي" : lang === "en" ? "Next" : "下一步"}
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      value={cooperationModel}
                      onChange={(e) => setCooperationModel(e.target.value)}
                      className="rounded-xl border border-slate-300 p-2.5 text-sm"
                    />
                    <input
                      value={capexRange}
                      onChange={(e) => setCapexRange(e.target.value)}
                      className="rounded-xl border border-slate-300 p-2.5 text-sm"
                    />
                    <input
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="rounded-xl border border-slate-300 p-2.5 text-sm"
                    />
                  </div>
                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                    >
                      {lang === "ar" ? "السابق" : lang === "en" ? "Back" : "上一步"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold"
                    >
                      {lang === "ar" ? "التالي" : lang === "en" ? "Next" : "下一步"}
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      required
                      value={legalName}
                      onChange={(e) => setLegalName(e.target.value)}
                      placeholder={lang === "ar" ? "الاسم القانوني للمنشأة" : lang === "en" ? "Legal Entity Name" : "企业法定名称"}
                      className="rounded-xl border border-slate-300 p-2.5 text-sm"
                    />
                    <input
                      required
                      value={regNumber}
                      onChange={(e) => setRegNumber(e.target.value)}
                      placeholder={lang === "ar" ? "رقم السجل / الرخصة" : lang === "en" ? "Registration ID" : "注册号 / 营业执照号"}
                      className="rounded-xl border border-slate-300 p-2.5 text-sm"
                    />
                    <input
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder={lang === "ar" ? "الجوال / البريد / WeChat" : lang === "en" ? "Phone / Email / WeChat" : "电话 / 邮箱 / 微信"}
                      className="rounded-xl border border-slate-300 p-2.5 text-sm"
                    />
                  </div>
                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                    >
                      {lang === "ar" ? "السابق" : lang === "en" ? "Back" : "上一步"}
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold"
                    >
                      {STAGES[0].cta[lang]}
                    </button>
                  </div>
                </div>
              )}
            </form>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                    {SECTORS[sector][lang]}
                  </span>
                  <h2 className="text-lg font-bold mt-2">
                    {lang === "ar"
                      ? `المرحلة الحالية: ${STAGES[unlockedStage - 1]?.title.ar}`
                      : lang === "en"
                      ? `Current Stage: ${STAGES[unlockedStage - 1]?.title.en}`
                      : `当前阶段：${STAGES[unlockedStage - 1]?.title.zh}`}
                  </h2>
                </div>
                {unlockedStage <= 4 && !paidStages.includes(unlockedStage) && (
                  <button
                    type="button"
                    onClick={() => {
                      setPaidStages((p) => [...p, unlockedStage]);
                      if (unlockedStage < 4) setUnlockedStage(unlockedStage + 1);
                    }}
                    className="px-5 py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold"
                  >
                    {STAGES[unlockedStage - 1].cta[lang]}
                  </button>
                )}
              </div>

              <div className="border border-emerald-200 bg-emerald-50/40 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold">
                    {lang === "ar"
                      ? "بوابة الموافقة المزدوجة (نافذة 8 أيام) — تطابق 89.8% WSM"
                      : lang === "en"
                      ? "Mutual Gate (8-Day Window) — 89.8% WSM Match"
                      : "双向确认机制（8 天窗口）—— 89.8% WSM 匹配"}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    {lang === "ar"
                      ? "الهوية محجوبة بالكامل حتى تأكيد الطرفين وتفعيل الإغلاق والتنفيذ ($8,000)."
                      : lang === "en"
                      ? "Identity remains hidden until both parties confirm and activate Deal Execution ($8,000)."
                      : "在双方确认并激活签约落地（$8,000）前身份严格保密。"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMutualGateConfirmed(true)}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
                >
                  {mutualGateConfirmed
                    ? lang === "ar"
                      ? "تم التأكيد ✓"
                      : lang === "en"
                      ? "Confirmed ✓"
                      : "已确认 ✓"
                    : lang === "ar"
                    ? "تأكيد الموافقة المزدوجة"
                    : lang === "en"
                    ? "Confirm Mutual Gate"
                    : "确认双向推进"}
                </button>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                {(
                  [
                    { key: "REASSIGN", ar: "ترحيل لشريك بديل", en: "Reassign Partner", zh: "匹配替代伙伴" },
                    { key: "HOLD", ar: "تجميد الرصيد", en: "Credit Hold", zh: "冻结额度" },
                    { key: "REFUND", ar: "استرداد المبلغ", en: "Refund", zh: "申请退款" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setSafeguardChoice(opt.key)}
                    className={`px-3 py-1.5 rounded-lg border font-semibold ${
                      safeguardChoice === opt.key ? "bg-slate-900 text-white border-slate-900" : "bg-white border-slate-200"
                    }`}
                  >
                    {opt[lang]}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {viewMode === "admin" && (
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm overflow-x-auto">
            <h2 className="text-base font-bold mb-4">
              {lang === "ar" ? "سجل الملفات والمطابقات" : lang === "en" ? "Cases & Match Queue" : "档案与匹配队列"}
            </h2>
            <table className="w-full text-xs text-start border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 px-2 text-start">ID</th>
                  <th className="py-2 px-2 text-start">WSM</th>
                  <th className="py-2 px-2 text-start">88d</th>
                  <th className="py-2 px-2 text-start">8d Gate</th>
                </tr>
              </thead>
              <tbody>
                {cases.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedCaseId(item.id)}
                    className={`border-b border-slate-100 cursor-pointer ${
                      item.id === selectedCase.id ? "bg-emerald-50/70 font-bold" : "hover:bg-slate-50"
                    }`}
                  >
                    <td className="py-3 px-2">{item.matchCode}</td>
                    <td className="py-3 px-2">{item.wsmScore}%</td>
                    <td className="py-3 px-2">{item.daysRemaining88}d</td>
                    <td className="py-3 px-2">{item.gateStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-base font-bold">{selectedCase.matchCode}</h3>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs space-y-1">
              <p><strong>SA:</strong> {selectedCase.saudiEntity}</p>
              <p><strong>CN:</strong> {selectedCase.chineseEntity}</p>
              <p className="text-amber-800 pt-1">{selectedCase.gapAlert}</p>
            </div>

            <button
              type="button"
              onClick={() =>
                setCases((prev) =>
                  prev.map((c) => (c.id === selectedCase.id ? { ...c, isVerified: true } : c))
                )
              }
              className="w-full py-2 px-3 rounded-xl text-xs font-bold bg-emerald-600 text-white"
            >
              {selectedCase.isVerified
                ? lang === "ar"
                  ? "معتمد كطرف موثّق ✓"
                  : lang === "en"
                  ? "Verified Entity ✓"
                  : "已认证主体 ✓"
                : lang === "ar"
                ? "اعتماد التوثيق"
                : lang === "en"
                ? "Approve Verification"
                : "通过资质核验"}
            </button>

            <div className="border-t border-slate-200 pt-3 space-y-2">
              <p className="text-xs font-bold">WSM Live: {liveWsm}%</p>
              <input type="range" min={0} max={100} value={c5Score} onChange={(e) => setC5Score(Number(e.target.value))} className="w-full" />
              <input type="range" min={0} max={100} value={c7Score} onChange={(e) => setC7Score(Number(e.target.value))} className="w-full" />
              <button
                type="button"
                onClick={() =>
                  setCases((prev) =>
                    prev.map((c) => (c.id === selectedCase.id ? { ...c, wsmScore: liveWsm } : c))
                  )
                }
                className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-slate-900 text-white"
              >
                {lang === "ar" ? "تحديث نتيجة WSM" : lang === "en" ? "Save WSM Score" : "更新 WSM 分数"}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
// === END OF INDOVA ===
