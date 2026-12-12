import {buildResources} from './brand-resources.mjs';
import {subpageAssets, serviceHeading, languageNav} from './subpage-layout.mjs';
import { twCopy, stripTw, decorateHome, addService } from './tw-campaign.mjs';
import { writeSeasonal } from './tw-seasonal.mjs';
import fs from "node:fs";
import path from "node:path";
import { seoEvidence, seoPhaseOnePages } from "./seo-phase-one-content.mjs";
import { buildEditorialBlog } from "./editorial-blog.mjs";
import { buildPublicTools } from "./build-public-tools.mjs";
import { recruitment } from './recruitment-config.mjs';
import { buildCreatorRecruitment } from "./build-creator-recruitment.mjs";
import { tiktokJa } from "./tiktok-service-ja.mjs";
import { caseHero, caseDecisions, caseHandover, taiwanDecisionModules, pricingDecisionModules, historicalPricing, decisionCss } from "./decision-page-modules.mjs";

const root = path.resolve(import.meta.dirname, "..");
const analyticsAssetVersion = "20261213-1";
const sourcePath = path.join(root, "index.html");
const baseUrl = "https://zhenguocool.com/";
const socialShareImage = "web-assets/og-zhenguocool-campaign-plan.webp";
const source = stripTw(fs.readFileSync(sourcePath, "utf8"));

const rootLocale = { key: "zh-Hant", dir: "", htmlLang: "zh-Hant", url: baseUrl, label: "榛菓行銷", isRoot: true };
const locales = [
  { key: "zh-Hant", dir: "zh-tw", htmlLang: "zh-Hant", url: `${baseUrl}zh-tw/`, label: "榛菓行銷" },
  { key: "zh-Hans", dir: "zh-cn", htmlLang: "zh-Hans", url: `${baseUrl}zh-cn/`, label: "榛果营销" },
  { key: "en", dir: "en", htmlLang: "en", url: `${baseUrl}en/`, label: "Zhenguo Marketing" }
];
const allLocales = [rootLocale, ...locales];
const tiktokSlug = "tiktok-influencer-marketing";
const japaneseServiceLocale = { key: "ja", dir: "ja", htmlLang: "ja", url: `${baseUrl}ja/`, label: "榛菓行銷" };
const localizedServiceLocales = (page) => page.slug === tiktokSlug ? [...locales, japaneseServiceLocale] : locales;
const homeAlternates = [...locales.map(({ htmlLang, url }) => [htmlLang, url]), ["x-default", baseUrl]];
const taiwanHomeMeta = {
  metaTitle: "台灣 KOL/KOC 行銷與跨境專案執行 | 榛菓行銷",
  metaDescription: "榛菓行銷協助台灣品牌規劃本地與跨境創作者合作，從 KOL/KOC 篩選、寄樣和內容審核到上刊追蹤。查看案例、合作流程與費用，提交品牌需求。"
};

const coreServiceProfiles = {
  "influencer-marketing-agency": {
    "zh-Hant": { compare: [["品牌自行執行", "已有名單、法務與催稿人力", "延誤、替補與授權由品牌承擔"], ["媒合平台", "只需要搜尋與初步接觸", "不會替品牌完成審稿與結案"], ["專案管理團隊", "需跨創作者統一條件與交付", "不適合只買帳號名單"]], timeline: [["需求確認", "拆出曝光、素材或銷售承接目標。"], ["候選評估", "比較受眾、內容語境、品牌安全與配合度。"], ["條件鎖定", "分開確認發布、授權、競品與修改範圍。"], ["上線結案", "整理連結、權利狀態與下一輪判斷。"]], cards: [["篩選標準", "近期內容是否能自然說明產品、受眾是否真的在目標市場、過往合作是否穩定。"], ["授權規則", "原始發布、品牌轉載、官網、白名單與廣告投放必須分項確認。"], ["費用因素", "創作者數量、內容形式、修改、使用權、競品限制與專案管理密度。"], ["主要風險", "把粉絲數當成唯一標準，或在內容完成後才補談授權。"], ["常見失敗", "沒有單一審稿窗口，導致多輪回覆與上線日失控。"], ["準備清單", "產品賣點、禁用說法、預算、時程、寄樣方式與內部決策者。"]] },
    "zh-Hans": { compare: [["品牌自行执行", "已有名单、法务和催稿人力", "延期、替补与授权由品牌承担"], ["媒合平台", "只需要搜索和初步接触", "不会替品牌完成审核和结案"], ["项目管理团队", "需跨创作者统一条件与交付", "不适合只买账号名单"]], timeline: [["需求确认", "拆分曝光、素材或销售承接目标。"], ["候选评估", "比较受众、内容语境、品牌安全和配合度。"], ["条款锁定", "分别确认发布、授权、竞品和修改范围。"], ["上线结案", "整理链接、权利状态和下一轮判断。"]], cards: [["筛选标准", "近期内容能否自然说明产品、受众是否在目标市场、过往合作是否稳定。"], ["授权规则", "原始发布、品牌转载、官网、白名单和广告投放必须分项确认。"], ["费用因素", "创作者数量、内容形式、修改、使用权、竞品限制与项目管理密度。"], ["主要风险", "把粉丝数当成唯一标准，或在内容完成后才补谈授权。"], ["常见失败", "没有单一审核窗口，造成多轮回复和上线日失控。"], ["准备清单", "产品卖点、禁用说法、预算、排期、寄样方式和内部决策者。"]] },
    en: { compare: [["Brand-managed", "You have a shortlist, legal support, and follow-up capacity", "The brand owns delays, replacements, and rights"], ["Creator platform", "You need discovery and first contact", "It does not complete review or close-out"], ["Campaign team", "You need aligned terms and delivery across creators", "It is not for list-only buying"]], timeline: [["Brief", "Separate awareness, asset, and conversion-handoff goals."], ["Evaluation", "Compare audience, content context, brand safety, and reliability."], ["Terms", "Confirm publishing, rights, exclusivity, and revisions separately."], ["Close-out", "Organize live links, rights status, and next-round decisions."]], cards: [["Selection standard", "Recent content must explain the product naturally, reach the intended market, and show reliable delivery."], ["Rights rule", "Original posting, reposting, website use, whitelisting, and paid media need separate approval."], ["Cost factors", "Creator count, format, revisions, rights, exclusivity, and management intensity."], ["Key risk", "Treating follower count as the only filter or negotiating rights after content is made."], ["Common failure", "No single review owner, causing uncontrolled revision loops and launch dates."], ["Preparation", "Product story, restricted claims, budget, timing, seeding, and one internal decision owner."]] }
  },
  "overseas-influencer-marketing-guide": {
    "zh-Hant": { compare: [["單一市場測試", "首次進入、承接頁與客服仍在驗證", "不宜直接承諾多國同步"], ["多國分批", "已有一國流程與素材基礎", "不能只翻譯同一份腳本"], ["同時多國", "物流、在地資源與審稿都已就緒", "不適合未確認產品限制的品牌"]], timeline: [["市場閘門", "確認可寄送性、承接頁、客服與必要標示。"], ["在地候選", "以語境、平台習慣與物流可行性篩選。"], ["寄樣與 brief", "先鎖地址、限制、文件與本地化內容條件。"], ["發布結案", "以各市場獨立節點與資料期間整理。"]], cards: [["篩選標準", "在地受眾、語言表達、產品可寄送性與回覆節奏缺一不可。"], ["授權規則", "地區、語言版本、媒體、期間與帳號授權不能預設共用。"], ["費用因素", "市場、物流、匯款文件、翻譯或在地化、內容與使用權。"], ["主要風險", "用台灣案例或價格替代海外證據，或未確認通關與產品限制。"], ["常見失敗", "承接頁、客服或產品資料未就緒就同時啟動多國合作。"], ["準備清單", "各市場產品資料、可用語言、禁用說法、寄樣限制、時程與預算。"]] },
    "zh-Hans": { compare: [["单一市场测试", "首次进入、承接页和客服仍在验证", "不宜直接承诺多国同步"], ["多国分批", "已有一国流程和素材基础", "不能只翻译同一份脚本"], ["同时多国", "物流、本地资源和审核均已就绪", "不适合未确认产品限制的品牌"]], timeline: [["市场闸门", "确认可寄送性、承接页、客服和必要标示。"], ["本地候选", "按语境、平台习惯和物流可行性筛选。"], ["寄样与 brief", "先锁定地址、限制、文件和本地化内容条件。"], ["发布结案", "按各市场独立节点和数据周期整理。"]], cards: [["筛选标准", "本地受众、语言表达、产品可寄送性和回复节奏缺一不可。"], ["授权规则", "地区、语言版本、媒体、期限和账号授权不能默认共用。"], ["费用因素", "市场、物流、汇款文件、翻译或本地化、内容和使用权。"], ["主要风险", "用台湾案例或价格替代海外证据，或未确认通关与产品限制。"], ["常见失败", "承接页、客服或产品资料未就绪就同时启动多国合作。"], ["准备清单", "各市场产品资料、可用语言、禁用说法、寄样限制、排期和预算。"]] },
    en: { compare: [["One-market test", "First entry with landing pages and support still being proven", "Do not promise multi-market rollout yet"], ["Phased markets", "One market workflow and assets already work", "Do not merely translate one script"], ["Parallel markets", "Logistics, local resources, and review are ready", "Not for brands with unresolved product constraints"]], timeline: [["Market gate", "Confirm shippability, landing pages, support, and required disclosure."], ["Local shortlist", "Screen for context, platform habits, and logistics feasibility."], ["Seeding and brief", "Lock address, restrictions, documents, and localized content terms."], ["Publish and close", "Report each market with its own milestones and data window."]], cards: [["Selection standard", "Local audience, language expression, shippability, and response rhythm are all required."], ["Rights rule", "Territory, language version, media, term, and account authorization are never assumed shared."], ["Cost factors", "Market, logistics, payment documents, localization, format, and usage rights."], ["Key risk", "Using Taiwan evidence or pricing as overseas proof, or skipping customs and product checks."], ["Common failure", "Launching several markets before landing pages, support, or materials are ready."], ["Preparation", "Market-ready materials, supported languages, restricted claims, shipping limits, timing, and budget."]] }
  },
  "japan-influencer-marketing-guide": {
    "zh-Hant": { compare: [["產品體驗合作", "需讓創作者實測與自然說明", "不宜壓縮寄樣與體驗時間"], ["素材授權合作", "品牌要重用內容", "不能把發布權當成廣告權"], ["日本市場專案", "需統整篩選、審稿與交付", "不適合只把台灣流程換成日文"]], timeline: [["資料準備", "提供規格、使用方式與可理解的日文或英文資料。"], ["人選與邀約", "確認內容情境、回覆節奏與合作條件。"], ["寄樣與審稿", "預留到貨、體驗、初稿與修改時間。"], ["授權結案", "分項記錄發布、轉載、官網與投放權利。"]], cards: [["篩選標準", "近期內容、受眾語境、產品示範能力與審稿配合度。"], ["授權規則", "原始貼文、品牌社群、官網、Spark Ads 或白名單要分開寫。"], ["費用因素", "內容格式、平台、體驗時間、修改輪次、使用期間與地區。"], ["主要風險", "在邀約後才確認寄樣限制、標示或可投放範圍。"], ["常見失敗", "直接套用台灣腳本，讓內容失去日本受眾能理解的情境。"], ["準備清單", "產品規格、禁用說法、素材、寄樣資訊、審稿人與最晚上線日。"]] },
    "zh-Hans": { compare: [["产品体验合作", "需要创作者实测和自然说明", "不宜压缩寄样与体验时间"], ["素材授权合作", "品牌要复用内容", "不能把发布权当成广告权"], ["日本市场项目", "需统筹筛选、审核和交付", "不适合只把台湾流程换成日文"]], timeline: [["资料准备", "提供规格、使用方法和可理解的日文或英文资料。"], ["候选与邀约", "确认内容情境、回复节奏和合作条件。"], ["寄样与审核", "预留到货、体验、初稿和修改时间。"], ["授权结案", "分项记录发布、转载、官网和投放权利。"]], cards: [["筛选标准", "近期内容、受众语境、产品演示能力和审核配合度。"], ["授权规则", "原始帖文、品牌社媒、官网、Spark Ads 或白名单应分别约定。"], ["费用因素", "内容形式、平台、体验时间、修改轮次、使用期限和地区。"], ["主要风险", "邀约后才确认寄样限制、标示或可投放范围。"], ["常见失败", "直接套用台湾脚本，让内容失去日本受众能理解的情境。"], ["准备清单", "产品规格、禁用说法、素材、寄样信息、审核人与最晚上线日。"]] },
    en: { compare: [["Product-experience work", "Creators need hands-on testing and natural explanation", "Do not compress seeding and experience time"], ["Asset-rights work", "The brand plans to reuse content", "Publishing rights are not paid-media rights"], ["Japan campaign", "Screening, review, and delivery need coordination", "Do not simply translate a Taiwan workflow"]], timeline: [["Materials", "Provide specifications, use instructions, and understandable Japanese or English materials."], ["Shortlist and outreach", "Confirm context, response rhythm, and terms."], ["Seeding and review", "Allow delivery, experience, first draft, and revision time."], ["Rights and close", "Record publishing, reposting, website, and paid-use rights separately."]], cards: [["Selection standard", "Recent content, audience context, product-demonstration ability, and review reliability."], ["Rights rule", "Original post, brand social, website, Spark Ads, and whitelisting need separate terms."], ["Cost factors", "Format, channel, experience time, revisions, usage term, and territory."], ["Key risk", "Confirming shipping limits, disclosure, or paid use only after outreach."], ["Common failure", "Reusing a Taiwan script without a context Japan audiences can understand."], ["Preparation", "Specifications, restricted claims, assets, seeding details, review owner, and latest launch date."]] }
  },
  "tiktok-koc-marketing-guide": {
    "zh-Hant": { compare: [["少量高影響力 KOL", "需要集中背書或深度說明", "不適合快速測多個角度"], ["批次 TikTok KOC", "要測試口吻、賣點與素材", "不保證單支爆量"], ["純 UGC 素材", "只要素材不需要創作者發布", "不可假設包含帳號或廣告授權"]], timeline: [["測試假設", "先定義想驗證的賣點、受眾與素材用途。"], ["批次篩選", "依內容節奏、受眾與可交付格式建立名單。"], ["寄樣與腳本", "提供必要事實與畫面方向，不強制同一句口播。"], ["上刊復盤", "比較素材角度、發布連結與可再利用權利。"]], cards: [["篩選標準", "近期短影音節奏、真實互動、產品情境與批次配合度。"], ["授權規則", "TikTok 原始發布、Spark Ads、下載剪輯與品牌二次使用須分開。"], ["費用因素", "創作者數量、影片支數、樣品、修改、素材交付與廣告權利。"], ["主要風險", "低預算期待爆量，或為了統一而抹掉創作者自然語氣。"], ["常見失敗", "沒有把每支影片的測試假設與承接頁對齊，最後無法比較。"], ["準備清單", "產品賣點、可寄樣數量、禁用說法、目標受眾、素材用途與上線窗。"]] },
    "zh-Hans": { compare: [["少量高影响力 KOL", "需要集中背书或深度说明", "不适合快速测试多个角度"], ["批次 TikTok KOC", "要测试口吻、卖点和素材", "不保证单条爆量"], ["纯 UGC 素材", "只要素材不需要创作者发布", "不能假设包含账号或广告授权"]], timeline: [["测试假设", "先定义想验证的卖点、受众和素材用途。"], ["批次筛选", "按内容节奏、受众和可交付格式建名单。"], ["寄样与脚本", "提供必要事实和画面方向，不强制同一句口播。"], ["发布复盘", "比较素材角度、发布链接和可再利用权利。"]], cards: [["筛选标准", "近期短视频节奏、真实互动、产品情境和批次配合度。"], ["授权规则", "TikTok 原始发布、Spark Ads、下载剪辑和品牌二次使用须分开。"], ["费用因素", "创作者数量、视频支数、样品、修改、素材交付和广告权利。"], ["主要风险", "低预算期待爆量，或为了统一而抹掉创作者自然语气。"], ["常见失败", "没有让每条视频的测试假设与承接页对齐，最后无法比较。"], ["准备清单", "产品卖点、可寄样数量、禁用说法、目标受众、素材用途和上线窗口。"]] },
    en: { compare: [["Focused KOLs", "You need concentrated endorsement or depth", "It is not for fast multi-angle testing"], ["Batch TikTok KOCs", "You need to test tone, claims, and assets", "It does not guarantee one viral post"], ["UGC-only assets", "You need assets without creator publishing", "Do not assume account or paid-use rights"]], timeline: [["Test hypothesis", "Define the claim, audience, and asset use you are testing."], ["Batch screen", "Build the list around video rhythm, audience, and deliverable format."], ["Seeding and brief", "Set facts and visual direction without forcing one script."], ["Publish and review", "Compare angles, live links, and reuse rights."]], cards: [["Selection standard", "Recent short-video rhythm, real engagement, product context, and batch reliability."], ["Rights rule", "TikTok publishing, Spark Ads, download/editing, and brand reuse are separate."], ["Cost factors", "Creator count, video count, samples, revisions, asset delivery, and paid-media rights."], ["Key risk", "Expecting virality from a low budget or removing natural creator language for consistency."], ["Common failure", "Not aligning each video hypothesis with the landing page, leaving nothing comparable."], ["Preparation", "Product claim, sample volume, restricted claims, target audience, asset use, and launch window."]] }
  },
  "influencer-marketing-costs": {
    "zh-Hant": { compare: [["創作者發布", "需要既有受眾與上刊連結", "不等於可投放素材"], ["內容製作與授權", "品牌要二次使用內容", "不含創作者發布除非另列"], ["專案管理", "需統一篩選、審稿與結案", "不能和創作者費混為一談"]], timeline: [["鎖定口徑", "先確認市場、平台、格式與合作目標。"], ["拆分報價", "把創作者、製作、權利、物流與管理分項。"], ["確認權利", "在內容製作前鎖期間、地區、媒體與帳號。"], ["結案核對", "以實際交付、上刊與權利狀態對照報價。"]], cards: [["篩選標準", "先選能承接目標的內容與受眾，再比相同口徑下的條件。"], ["授權規則", "品牌社群、官網、白名單、廣告與剪輯都可能是不同費用項。"], ["費用因素", "市場、平台、格式、創作者數、修改、使用權、物流與管理範圍。"], ["主要風險", "只比較單價，忽略稅、權利、樣品、修改與專案工作。"], ["常見失敗", "上刊後才補談廣告或剪輯權，導致素材無法再利用。"], ["準備清單", "預算範圍、內容目標、使用權需求、時程、寄樣與審稿規則。"]] },
    "zh-Hans": { compare: [["创作者发布", "需要既有受众和发布链接", "不等于可投放素材"], ["内容制作与授权", "品牌要二次使用内容", "不含创作者发布，除非另列"], ["项目管理", "需统一筛选、审核和结案", "不能与创作者费混为一谈"]], timeline: [["锁定口径", "先确认市场、平台、形式和合作目标。"], ["拆分报价", "将创作者、制作、权利、物流和管理分项。"], ["确认权利", "内容制作前锁定期限、地区、媒体和账号。"], ["结案核对", "按实际交付、发布和权利状态对照报价。"]], cards: [["筛选标准", "先选能承接目标的内容和受众，再比相同口径下的条件。"], ["授权规则", "品牌社媒、官网、白名单、广告和剪辑都可能是不同费用项。"], ["费用因素", "市场、平台、形式、创作者数、修改、使用权、物流和管理范围。"], ["主要风险", "只比单价，忽略税、权利、样品、修改和项目工作。"], ["常见失败", "发布后才补谈广告或剪辑权，导致素材无法复用。"], ["准备清单", "预算范围、内容目标、使用权需求、排期、寄样和审核规则。"]] },
    en: { compare: [["Creator publishing", "You need an existing audience and live link", "It does not automatically include paid-use assets"], ["Production and rights", "The brand needs to reuse content", "It excludes creator publishing unless listed"], ["Project management", "Screening, review, and close-out need coordination", "It must not be mixed with creator fees"]], timeline: [["Set the basis", "Confirm market, channel, format, and campaign objective first."], ["Split the quote", "Separate creator, production, rights, logistics, and management."], ["Confirm rights", "Set term, territory, media, and account use before production."], ["Close-out check", "Match the quote with actual delivery, publishing, and rights status."]], cards: [["Selection standard", "Choose content and audience that can carry the objective before comparing terms on the same basis."], ["Rights rule", "Brand social, website, whitelisting, paid media, and editing can each be separate cost items."], ["Cost factors", "Market, channel, format, creator count, revisions, rights, logistics, and management scope."], ["Key risk", "Comparing unit prices while ignoring tax, rights, samples, revisions, and project work."], ["Common failure", "Negotiating advertising or editing rights only after publishing, leaving assets unusable."], ["Preparation", "Budget range, content objective, rights needs, timing, seeding, and review rules."]] }
  }
};

const servicePages = [
  {
    slug: "kol-marketing",
    name: {
      "zh-Hant": "KOL 行銷",
      "zh-Hans": "KOL 营销",
      en: "KOL Marketing"
    },
    title: {
      "zh-Hant": "KOL 行銷服務 | 海外創作者合作與品牌口碑",
      "zh-Hans": "KOL 营销服务 | 海外创作者合作与品牌口碑",
      en: "KOL Marketing Service | Overseas Creator Partnerships"
    },
    description: {
      "zh-Hant": "榛菓行銷提供 KOL 行銷服務，協助品牌依市場、受眾與內容情境篩選海外 KOL/KOC，管理洽談、寄樣、內容審核與成效追蹤。",
      "zh-Hans": "榛果营销提供 KOL 营销服务，协助品牌依市场、受众与内容情境筛选海外 KOL/KOC，管理洽谈、寄样、内容审核与成效追踪。",
      en: "Zhenguo Marketing provides KOL marketing services for overseas creator screening, negotiation, product seeding, content review, and performance tracking."
    },
    intro: {
      "zh-Hant": "KOL 行銷適合需要建立市場認知、品牌信任與口碑討論的品牌。榛菓會依品牌定位、受眾市場、內容風格與合作目標，協助篩選適合的 KOL/KOC，而不是只用粉絲數判斷。",
      "zh-Hans": "KOL 营销适合需要建立市场认知、品牌信任与口碑讨论的品牌。榛果会依品牌定位、受众市场、内容风格与合作目标，协助筛选适合的 KOL/KOC，而不是只用粉丝数判断。",
      en: "KOL marketing is useful when a brand needs awareness, trust, and word of mouth. Zhenguo screens KOLs and KOCs by brand positioning, audience market, content style, and campaign objective, not follower count alone."
    },
    faqOne: {
      "zh-Hant": ["KOL 行銷適合哪些品牌？", "適合正在進入新市場、需要建立信任背書、或希望讓產品被更自然說明的品牌。"],
      "zh-Hans": ["KOL 营销适合哪些品牌？", "适合正在进入新市场、需要建立信任背书，或希望让产品被更自然说明的品牌。"],
      en: ["Which brands should use KOL marketing?", "It fits brands entering new markets, building trust, or needing creators to explain product value naturally."]
    }
  },
  {
    slug: tiktokSlug,
    name: {
      "zh-Hant": "TikTok 網紅行銷",
      "zh-Hans": "TikTok 网红营销",
      en: "TikTok Influencer Marketing",
      ja: tiktokJa.name
    },
    title: {
      "zh-Hant": "TikTok 網紅行銷服務 | 短影音創作者合作",
      "zh-Hans": "TikTok 网红营销服务 | 短视频创作者合作",
      en: "TikTok Influencer Marketing Service | Short-Video Creator Campaigns",
      ja: tiktokJa.title
    },
    description: {
      "zh-Hant": "TikTok 網紅行銷服務協助品牌規劃短影音合作、創作者篩選、腳本方向、內容審核與發布追蹤，適合海外市場快速建立曝光與討論。",
      "zh-Hans": "TikTok 网红营销服务协助品牌规划短视频合作、创作者筛选、脚本方向、内容审核与发布追踪，适合海外市场快速建立曝光与讨论。",
      en: "TikTok influencer marketing service for short-video creator screening, script direction, content review, publishing, and tracking in overseas markets.",
      ja: tiktokJa.description
    },
    intro: {
      "zh-Hant": "TikTok 適合用快速、生活化、可複製的內容切入海外受眾。榛菓會依市場與產品特性，協助品牌找到適合的短影音創作者與內容角度。",
      "zh-Hans": "TikTok 适合用快速、生活化、可复制的内容切入海外受众。榛果会依市场与产品特性，协助品牌找到适合的短视频创作者与内容角度。",
      en: "TikTok is useful for fast, everyday, repeatable content that reaches overseas audiences. Zhenguo helps brands select short-video creators and content angles by market and product context.",
      ja: tiktokJa.intro
    },
    faqOne: {
      "zh-Hant": ["TikTok 網紅合作費用如何計算？", "通常依創作者等級、影片支數、授權範圍、腳本修改需求與是否搭配投放而不同。"],
      "zh-Hans": ["TikTok 网红合作费用如何计算？", "通常依创作者等级、视频支数、授权范围、脚本修改需求与是否搭配投放而不同。"],
      en: ["How are TikTok creator fees calculated?", "Fees usually depend on creator tier, video count, usage rights, script revisions, and whether paid amplification is included."]
    }
  },
  {
    slug: "youtube-influencer-marketing",
    name: {
      "zh-Hant": "YouTube 網紅行銷",
      "zh-Hans": "YouTube 网红营销",
      en: "YouTube Influencer Marketing"
    },
    title: {
      "zh-Hant": "YouTube 網紅行銷服務 | 長影音業配與內容合作",
      "zh-Hans": "YouTube 网红营销服务 | 长视频业配与内容合作",
      en: "YouTube Influencer Marketing Service | Sponsored Video Campaigns"
    },
    description: {
      "zh-Hant": "YouTube 網紅行銷適合需要完整說明產品價值、建立信任與沉澱搜尋內容的品牌，榛菓協助創作者提案、腳本審核、發布與成效整理。",
      "zh-Hans": "YouTube 网红营销适合需要完整说明产品价值、建立信任与沉淀搜索内容的品牌，榛果协助创作者提案、脚本审核、发布与成效整理。",
      en: "YouTube influencer marketing helps brands explain product value, build trust, and create searchable content through creator proposals, script review, publishing, and reporting."
    },
    intro: {
      "zh-Hant": "YouTube 適合需要深度說明、使用教學、評測或信任背書的產品。榛菓協助品牌管理主題確認、創作者提案、腳本或大綱審核、成片確認與發布追蹤。",
      "zh-Hans": "YouTube 适合需要深度说明、使用教学、评测或信任背书的产品。榛果协助品牌管理主题确认、创作者提案、脚本或大纲审核、成片确认与发布追踪。",
      en: "YouTube fits products that need deeper explanation, tutorials, reviews, or trust-building. Zhenguo manages topic alignment, creator proposals, script or outline review, final video checks, and publishing follow-up."
    },
    faqOne: {
      "zh-Hant": ["YouTube 業配合作流程是什麼？", "流程包含主題確認、創作者提案、腳本或大綱審核、拍攝製作、成片確認、發布與數據整理。"],
      "zh-Hans": ["YouTube 业配合作流程是什么？", "流程包含主题确认、创作者提案、脚本或大纲审核、拍摄制作、成片确认、发布与数据整理。"],
      en: ["What is the YouTube sponsorship workflow?", "It includes topic alignment, creator proposal, script or outline review, production, final video check, publishing, and reporting."]
    }
  },
  {
    slug: "instagram-influencer-marketing",
    name: {
      "zh-Hant": "Instagram 網紅行銷",
      "zh-Hans": "Instagram 网红营销",
      en: "Instagram Influencer Marketing"
    },
    title: {
      "zh-Hant": "Instagram 網紅行銷服務 | Reels、貼文與品牌口碑",
      "zh-Hans": "Instagram 网红营销服务 | Reels、帖文与品牌口碑",
      en: "Instagram Influencer Marketing Service | Reels, Posts, and Brand Trust"
    },
    description: {
      "zh-Hant": "Instagram 網紅行銷服務協助品牌規劃 Reels、圖文貼文與限時動態合作，適合美妝、生活、餐飲、旅遊與品牌形象建立。",
      "zh-Hans": "Instagram 网红营销服务协助品牌规划 Reels、图文帖文与限时动态合作，适合美妆、生活、餐饮、旅游与品牌形象建立。",
      en: "Instagram influencer marketing service for Reels, posts, and Stories, suitable for beauty, lifestyle, food, travel, and brand image building."
    },
    intro: {
      "zh-Hant": "Instagram 適合建立生活風格、品牌美感與可分享的口碑內容。榛菓協助品牌依目標市場挑選創作者，規劃 Reels、貼文、限時動態與素材授權。",
      "zh-Hans": "Instagram 适合建立生活风格、品牌美感与可分享的口碑内容。榛果协助品牌依目标市场挑选创作者，规划 Reels、帖文、限时动态与素材授权。",
      en: "Instagram is useful for lifestyle positioning, brand aesthetics, and shareable word-of-mouth content. Zhenguo helps select creators and plan Reels, posts, Stories, and usage rights."
    },
    faqOne: {
      "zh-Hant": ["Instagram 網紅行銷適合什麼目標？", "適合建立品牌形象、生活情境、產品口碑與可再利用的社群素材。"],
      "zh-Hans": ["Instagram 网红营销适合什么目标？", "适合建立品牌形象、生活情境、产品口碑与可再利用的社群素材。"],
      en: ["What goals fit Instagram influencer marketing?", "It fits brand image, lifestyle context, product word of mouth, and reusable social assets."]
    }
  },
  {
    slug: "overseas-influencer-marketing",
    name: {
      "zh-Hant": "海外網紅行銷",
      "zh-Hans": "海外网红营销",
      en: "Overseas Influencer Marketing"
    },
    title: {
      "zh-Hant": "海外網紅行銷服務 | 美國、日本、韓國與東南亞市場",
      "zh-Hans": "海外网红营销服务 | 美国、日本、韩国与东南亚市场",
      en: "Overseas Influencer Marketing Service | US, Japan, Korea, and Southeast Asia"
    },
    description: {
      "zh-Hant": "海外網紅行銷服務協助跨境品牌進入美國、日本、韓國與東南亞市場，包含市場方向、創作者篩選、合作洽談、寄樣管理與內容追蹤。",
      "zh-Hans": "海外网红营销服务协助跨境品牌进入美国、日本、韩国与东南亚市场，包含市场方向、创作者筛选、合作洽谈、寄样管理与内容追踪。",
      en: "Overseas influencer marketing service for brands entering the US, Japan, Korea, and Southeast Asia, covering market direction, creator screening, negotiation, seeding, and content tracking."
    },
    intro: {
      "zh-Hant": "海外網紅行銷不只是翻譯內容，而是要理解目標市場的平台習慣、創作者溝通方式、寄樣節奏與內容審核標準。榛菓協助品牌把出海合作拆成可執行流程。",
      "zh-Hans": "海外网红营销不只是翻译内容，而是要理解目标市场的平台习惯、创作者沟通方式、寄样节奏与内容审核标准。榛果协助品牌把出海合作拆成可执行流程。",
      en: "Overseas influencer marketing is not just translated content. It requires market understanding, platform habits, creator communication, product seeding rhythm, and content review standards. Zhenguo turns market entry collaborations into executable workflows."
    },
    faqOne: {
      "zh-Hant": ["海外網紅行銷如何開始？", "先確認目標市場、平台、產品限制與預算範圍，再進行創作者篩選、合作洽談與內容規劃。"],
      "zh-Hans": ["海外网红营销如何开始？", "先确认目标市场、平台、产品限制与预算范围，再进行创作者筛选、合作洽谈与内容规划。"],
      en: ["How should overseas influencer marketing start?", "Start by confirming the target market, platform, product constraints, and budget range, then move into creator screening, negotiation, and content planning."]
    }
  },
  {
    slug: "tiktok-koc-marketing",
    name: {
      "zh-Hant": "TikTok KOC 行銷",
      "zh-Hans": "TikTok KOC 营销",
      en: "TikTok KOC Marketing"
    },
    title: {
      "zh-Hant": "TikTok KOC 行銷服務 | 短影音口碑與素材測試",
      "zh-Hans": "TikTok KOC 营销服务 | 短视频口碑与素材测试",
      en: "TikTok KOC Marketing Service | Short-Video Word of Mouth"
    },
    description: {
      "zh-Hant": "TikTok KOC 行銷適合品牌用多位短影音創作者測試內容角度、累積口碑素材，榛菓協助篩選、洽談、寄樣、審稿與上刊追蹤。",
      "zh-Hans": "TikTok KOC 营销适合品牌用多位短视频创作者测试内容角度、累积口碑素材，榛果协助筛选、洽谈、寄样、审核与发布追踪。",
      en: "TikTok KOC marketing helps brands test content angles and build word-of-mouth assets through multiple short-video creators, with screening, negotiation, seeding, review, and publishing follow-up."
    },
    intro: {
      "zh-Hant": "TikTok KOC 適合需要快速測試內容語感、產品賣點與受眾反應的品牌。重點不是找最多帳號，而是讓每位創作者都能產出可判斷、可追蹤、可複用的內容。",
      "zh-Hans": "TikTok KOC 适合需要快速测试内容语感、产品卖点与受众反应的品牌。重点不是找最多账号，而是让每位创作者都能产出可判断、可追踪、可复用的内容。",
      en: "TikTok KOCs are useful for testing content tone, product angles, and audience response quickly. The goal is not the largest list, but content that can be judged, tracked, and reused."
    },
    faqOne: {
      "zh-Hant": ["TikTok KOC 適合什麼品牌？", "適合有明確產品賣點、可寄樣、希望用短影音測試口碑或素材角度的品牌。"],
      "zh-Hans": ["TikTok KOC 适合什么品牌？", "适合有明确产品卖点、可寄样、希望用短视频测试口碑或素材角度的品牌。"],
      en: ["Which brands fit TikTok KOC marketing?", "It fits brands with clear product value, sample availability, and a need to test word-of-mouth or creative angles through short video."]
    }
  },
  {
    slug: "youtube-influencer-review",
    name: {
      "zh-Hant": "YouTube 網紅評測",
      "zh-Hans": "YouTube 网红评测",
      en: "YouTube Influencer Reviews"
    },
    title: {
      "zh-Hant": "YouTube 網紅評測合作 | 產品開箱、教學與深度內容",
      "zh-Hans": "YouTube 网红评测合作 | 产品开箱、教学与深度内容",
      en: "YouTube Influencer Review Service | Product Reviews and Tutorials"
    },
    description: {
      "zh-Hant": "YouTube 網紅評測適合需要完整說明產品價值、建立信任與長尾搜尋內容的品牌，包含創作者篩選、主題提案、腳本方向與發布追蹤。",
      "zh-Hans": "YouTube 网红评测适合需要完整说明产品价值、建立信任与长尾搜索内容的品牌，包含创作者筛选、主题提案、脚本方向与发布追踪。",
      en: "YouTube influencer reviews help brands explain product value, build trust, and create long-tail searchable content through creator screening, topic planning, script direction, and publishing follow-up."
    },
    intro: {
      "zh-Hant": "YouTube 評測合作適合功能型、單價較高、需要展示使用情境的產品。榛菓協助品牌把產品重點轉成創作者能自然說明的內容方向。",
      "zh-Hans": "YouTube 评测合作适合功能型、单价较高、需要展示使用情境的产品。榛果协助品牌把产品重点转成创作者能自然说明的内容方向。",
      en: "YouTube review collaborations fit functional or higher-ticket products that need usage context. Zhenguo turns product points into creator-friendly content direction."
    },
    faqOne: {
      "zh-Hant": ["YouTube 評測需要品牌準備什麼？", "建議準備產品賣點、使用情境、禁用說法、寄樣資訊、希望出現的重點與審稿規則。"],
      "zh-Hans": ["YouTube 评测需要品牌准备什么？", "建议准备产品卖点、使用情境、禁用说法、寄样信息、希望出现的重点与审核规则。"],
      en: ["What should brands prepare for a YouTube review?", "Prepare product value points, usage context, restricted claims, seeding details, key messages, and review rules."]
    }
  },
  {
    slug: "instagram-kol-collaboration",
    name: {
      "zh-Hant": "Instagram KOL 合作",
      "zh-Hans": "Instagram KOL 合作",
      en: "Instagram KOL Collaboration"
    },
    title: {
      "zh-Hant": "Instagram KOL 合作服務 | Reels、貼文與限時動態",
      "zh-Hans": "Instagram KOL 合作服务 | Reels、帖文与限时动态",
      en: "Instagram KOL Collaboration Service | Reels, Posts, and Stories"
    },
    description: {
      "zh-Hant": "Instagram KOL 合作服務協助品牌規劃 Reels、貼文、限時動態與素材授權，適合美妝、生活、餐飲、旅遊與品牌形象建立。",
      "zh-Hans": "Instagram KOL 合作服务协助品牌规划 Reels、帖文、限时动态与素材授权，适合美妆、生活、餐饮、旅游与品牌形象建立。",
      en: "Instagram KOL collaboration service for Reels, posts, Stories, and usage rights, suitable for beauty, lifestyle, food, travel, and brand image building."
    },
    intro: {
      "zh-Hant": "Instagram KOL 合作的重點在畫面質感、生活情境與可轉發素材。榛菓協助品牌確認創作者風格、合作格式、審稿節奏與素材使用範圍。",
      "zh-Hans": "Instagram KOL 合作的重点在画面质感、生活情境与可转发素材。榛果协助品牌确认创作者风格、合作格式、审核节奏与素材使用范围。",
      en: "Instagram KOL work depends on visual quality, lifestyle context, and reusable assets. Zhenguo helps align creator style, format, review rhythm, and usage scope."
    },
    faqOne: {
      "zh-Hant": ["Instagram KOL 合作適合什麼目標？", "適合品牌形象、生活情境、口碑素材、活動曝光與可二次使用的社群內容。"],
      "zh-Hans": ["Instagram KOL 合作适合什么目标？", "适合品牌形象、生活情境、口碑素材、活动曝光与可二次使用的社群内容。"],
      en: ["What goals fit Instagram KOL collaboration?", "It fits brand image, lifestyle context, word-of-mouth assets, campaign exposure, and reusable social content."]
    }
  },
  {
    slug: "korea-influencer-marketing",
    name: {
      "zh-Hant": "韓國網紅行銷",
      "zh-Hans": "韩国网红营销",
      en: "Korea Influencer Marketing"
    },
    title: {
      "zh-Hant": "韓國網紅行銷服務 | 韓國 KOL/KOC 合作執行",
      "zh-Hans": "韩国网红营销服务 | 韩国 KOL/KOC 合作执行",
      en: "Korea Influencer Marketing Service | Korean KOL/KOC Campaigns"
    },
    description: {
      "zh-Hant": "韓國網紅行銷服務協助品牌篩選韓國 KOL/KOC、規劃內容方向、管理洽談寄樣、審稿與發布追蹤，適合美妝、食品、遊戲與生活品牌。",
      "zh-Hans": "韩国网红营销服务协助品牌筛选韩国 KOL/KOC、规划内容方向、管理洽谈寄样、审核与发布追踪，适合美妆、食品、游戏与生活品牌。",
      en: "Korea influencer marketing service for Korean KOL/KOC screening, content direction, negotiation, seeding, review, and publishing follow-up across beauty, food, gaming, and lifestyle brands."
    },
    intro: {
      "zh-Hant": "韓國市場重視內容語境、創作者調性與產品呈現方式。榛菓協助品牌把合作條件整理清楚，再篩選適合的韓國創作者。",
      "zh-Hans": "韩国市场重视内容语境、创作者调性与产品呈现方式。榛果协助品牌把合作条件整理清楚，再筛选适合的韩国创作者。",
      en: "The Korean market depends on content context, creator tone, and product presentation. Zhenguo clarifies collaboration conditions before screening suitable Korean creators."
    },
    faqOne: {
      "zh-Hant": ["韓國網紅合作適合哪些品類？", "常見品類包含美妝、食品飲料、遊戲、生活用品、旅遊與零售通路活動。"],
      "zh-Hans": ["韩国网红合作适合哪些品类？", "常见品类包含美妆、食品饮料、游戏、生活用品、旅游与零售通路活动。"],
      en: ["Which categories fit Korean influencer campaigns?", "Common categories include beauty, food and beverage, gaming, lifestyle products, travel, and retail activations."]
    }
  },
  {
    slug: "japan-influencer-marketing",
    name: {
      "zh-Hant": "日本網紅行銷",
      "zh-Hans": "日本网红营销",
      en: "Japan Influencer Marketing"
    },
    title: {
      "zh-Hant": "日本網紅行銷服務 | 日本 KOL/KOC 合作與內容審核",
      "zh-Hans": "日本网红营销服务 | 日本 KOL/KOC 合作与内容审核",
      en: "Japan Influencer Marketing Service | Japanese KOL/KOC Campaigns"
    },
    description: {
      "zh-Hant": "日本網紅行銷服務協助品牌規劃日本 KOL/KOC 合作，包含創作者篩選、合作洽談、寄樣、內容方向、審稿與發布追蹤。",
      "zh-Hans": "日本网红营销服务协助品牌规划日本 KOL/KOC 合作，包含创作者筛选、合作洽谈、寄样、内容方向、审核与发布追踪。",
      en: "Japan influencer marketing service for Japanese KOL/KOC campaigns, including creator screening, negotiation, product seeding, content direction, review, and publishing follow-up."
    },
    intro: {
      "zh-Hant": "日本網紅合作需要更細的溝通、審稿與時程管理。榛菓協助品牌把產品資訊、表述限制與合作條件整理成創作者容易理解的 brief。",
      "zh-Hans": "日本网红合作需要更细的沟通、审核与时程管理。榛果协助品牌把产品信息、表述限制与合作条件整理成创作者容易理解的 brief。",
      en: "Japanese influencer campaigns need careful communication, review, and timing. Zhenguo turns product details, claim restrictions, and collaboration terms into creator-friendly briefs."
    },
    faqOne: {
      "zh-Hant": ["日本網紅合作最容易卡在哪裡？", "常見卡點是溝通細節、審稿節奏、授權範圍、寄樣時間與品牌表述限制。"],
      "zh-Hans": ["日本网红合作最容易卡在哪里？", "常见卡点是沟通细节、审核节奏、授权范围、寄样时间与品牌表述限制。"],
      en: ["Where do Japan influencer campaigns usually get stuck?", "Common blockers include communication details, review rhythm, usage rights, seeding timing, and claim restrictions."]
    }
  },
  {
    slug: "gaming-influencer-marketing",
    name: {
      "zh-Hant": "遊戲網紅行銷",
      "zh-Hans": "游戏网红营销",
      en: "Gaming Influencer Marketing"
    },
    title: {
      "zh-Hant": "遊戲網紅行銷服務 | 實況主、短影音與社群活動",
      "zh-Hans": "游戏网红营销服务 | 实况主、短视频与社群活动",
      en: "Gaming Influencer Marketing Service | Streamers, Short Video, and Community Campaigns"
    },
    description: {
      "zh-Hant": "遊戲網紅行銷服務協助遊戲品牌規劃實況主、YouTube、TikTok 與社群創作者合作，包含名單篩選、內容方向、活動節奏與發布追蹤。",
      "zh-Hans": "游戏网红营销服务协助游戏品牌规划实况主、YouTube、TikTok 与社群创作者合作，包含名单筛选、内容方向、活动节奏与发布追踪。",
      en: "Gaming influencer marketing service for streamer, YouTube, TikTok, and community creator campaigns, including shortlist screening, content direction, activation rhythm, and publishing follow-up."
    },
    intro: {
      "zh-Hant": "遊戲合作不只要曝光，還要讓玩家理解玩法、角色、活動與參與理由。榛菓協助把遊戲賣點轉成創作者能執行的內容場景。",
      "zh-Hans": "游戏合作不只要曝光，还要让玩家理解玩法、角色、活动与参与理由。榛果协助把游戏卖点转成创作者能执行的内容场景。",
      en: "Gaming campaigns need more than exposure. Players must understand gameplay, characters, events, and reasons to join. Zhenguo turns game selling points into creator-ready content contexts."
    },
    faqOne: {
      "zh-Hant": ["遊戲網紅行銷適合哪些合作形式？", "常見形式包含實況、短影音挑戰、遊戲評測、活動宣傳、角色主題內容與社群互動。"],
      "zh-Hans": ["游戏网红营销适合哪些合作形式？", "常见形式包含实况、短视频挑战、游戏评测、活动宣传、角色主题内容与社群互动。"],
      en: ["What formats fit gaming influencer marketing?", "Common formats include livestreaming, short-video challenges, game reviews, event promotion, character-themed content, and community interaction."]
    }
  },
  {
    slug: "beauty-influencer-marketing",
    name: {
      "zh-Hant": "美妝網紅行銷",
      "zh-Hans": "美妆网红营销",
      en: "Beauty Influencer Marketing"
    },
    title: {
      "zh-Hant": "美妝網紅行銷服務 | 試用、妝容內容與口碑素材",
      "zh-Hans": "美妆网红营销服务 | 试用、妆容内容与口碑素材",
      en: "Beauty Influencer Marketing Service | Reviews, Looks, and Word-of-Mouth Assets"
    },
    description: {
      "zh-Hant": "美妝網紅行銷服務協助品牌規劃試用、妝容示範、開箱、短影音與圖文合作，管理創作者篩選、寄樣、內容審核與發布追蹤。",
      "zh-Hans": "美妆网红营销服务协助品牌规划试用、妆容示范、开箱、短视频与图文合作，管理创作者筛选、寄样、内容审核与发布追踪。",
      en: "Beauty influencer marketing service for reviews, makeup looks, unboxing, short videos, and posts, managing creator screening, seeding, content review, and publishing follow-up."
    },
    intro: {
      "zh-Hant": "美妝合作重視膚質、色號、使用感與畫面呈現。榛菓協助品牌篩選適合的創作者，並把審稿重點整理成可執行的內容方向。",
      "zh-Hans": "美妆合作重视肤质、色号、使用感与画面呈现。榛果协助品牌筛选适合的创作者，并把审核重点整理成可执行的内容方向。",
      en: "Beauty campaigns depend on skin type, shade, usage feel, and visual presentation. Zhenguo screens suitable creators and turns review priorities into executable content direction."
    },
    faqOne: {
      "zh-Hant": ["美妝網紅合作需要注意什麼？", "需要注意膚質與色號匹配、功效表述限制、試用時間、素材授權與是否可二次投放。"],
      "zh-Hans": ["美妆网红合作需要注意什么？", "需要注意肤质与色号匹配、功效表述限制、试用时间、素材授权与是否可二次投放。"],
      en: ["What should beauty influencer campaigns watch for?", "Watch for skin and shade fit, claim restrictions, trial period, usage rights, and whether paid media reuse is allowed."]
    }
  },
  {
    slug: "food-influencer-marketing",
    name: {
      "zh-Hant": "食品網紅行銷",
      "zh-Hans": "食品网红营销",
      en: "Food Influencer Marketing"
    },
    title: {
      "zh-Hant": "食品網紅行銷服務 | 試吃、門市體驗與口碑內容",
      "zh-Hans": "食品网红营销服务 | 试吃、门店体验与口碑内容",
      en: "Food Influencer Marketing Service | Tastings, Store Visits, and Word of Mouth"
    },
    description: {
      "zh-Hant": "食品網紅行銷服務協助品牌規劃試吃、門市體驗、短影音、圖文與在地口碑合作，包含創作者篩選、寄樣安排、內容審核與上刊整理。",
      "zh-Hans": "食品网红营销服务协助品牌规划试吃、门店体验、短视频、图文与在地口碑合作，包含创作者筛选、寄样安排、内容审核与发布整理。",
      en: "Food influencer marketing service for tastings, store visits, short videos, posts, and local word-of-mouth campaigns, including creator screening, seeding, content review, and publishing records."
    },
    intro: {
      "zh-Hant": "食品合作要把口味、場景、購買方式與到店理由說清楚。榛菓協助品牌依市場與通路，挑選能自然呈現體驗的創作者。",
      "zh-Hans": "食品合作要把口味、场景、购买方式与到店理由说清楚。榛果协助品牌依市场与渠道，挑选能自然呈现体验的创作者。",
      en: "Food campaigns need to explain taste, context, purchase path, and reasons to visit. Zhenguo selects creators who can present the experience naturally by market and channel."
    },
    faqOne: {
      "zh-Hant": ["食品網紅行銷適合哪種品牌？", "適合食品飲料、餐飲門市、伴手禮、零售新品與需要試吃體驗或在地口碑的品牌。"],
      "zh-Hans": ["食品网红营销适合哪种品牌？", "适合食品饮料、餐饮门店、伴手礼、零售新品与需要试吃体验或在地口碑的品牌。"],
      en: ["Which brands fit food influencer marketing?", "It fits food and beverage, restaurants, gift products, retail launches, and brands needing tasting experiences or local word of mouth."]
    }
  },
  {
    slug: "ugc-content-creation",
    name: {
      "zh-Hant": "UGC 素材製作",
      "zh-Hans": "UGC 素材制作",
      en: "UGC Content Creation"
    },
    title: {
      "zh-Hant": "UGC 素材製作服務 | 可投放的創作者短影音內容",
      "zh-Hans": "UGC 素材制作服务 | 可投放的创作者短视频内容",
      en: "UGC Content Creation Service | Creator Videos for Paid Media"
    },
    description: {
      "zh-Hant": "UGC 素材製作服務協助品牌以創作者視角產出短影音、開箱、實測與使用情境素材，並事先確認授權、內容重點與後續投放需求。",
      "zh-Hans": "UGC 素材制作服务协助品牌以创作者视角产出短视频、开箱、实测与使用情境素材，并事先确认授权、内容重点与后续投放需求。",
      en: "UGC content creation service for creator-led short videos, unboxing, product testing, and usage scenarios, with usage rights and paid-media needs aligned upfront."
    },
    intro: {
      "zh-Hant": "UGC 的價值不只是自然口碑，而是讓品牌取得更接近真實使用者語氣的素材。榛菓會先確認素材用途、授權範圍與內容重點，再挑選適合出鏡與執行的創作者。",
      "zh-Hans": "UGC 的价值不只是自然口碑，而是让品牌取得更接近真实使用者语气的素材。榛果会先确认素材用途、授权范围与内容重点，再挑选适合出镜与执行的创作者。",
      en: "UGC is more than organic word of mouth. It gives brands assets that sound closer to real users. Zhenguo aligns usage, rights, and key messages before selecting creators who can appear on camera and deliver."
    },
    faqOne: {
      "zh-Hant": ["UGC 素材可以用於廣告投放嗎？", "可以，但需要在合作前確認素材使用期間、投放渠道、剪輯方式與肖像授權範圍。"],
      "zh-Hans": ["UGC 素材可以用于广告投放吗？", "可以，但需要在合作前确认素材使用期间、投放渠道、剪辑方式与肖像授权范围。"],
      en: ["Can UGC assets be used in paid ads?", "Yes, but usage period, media channels, editing permissions, and likeness rights should be agreed before the collaboration."]
    }
  },
  {
    slug: "ecommerce-influencer-marketing",
    name: {
      "zh-Hant": "電商網紅行銷",
      "zh-Hans": "电商网红营销",
      en: "Ecommerce Influencer Marketing"
    },
    title: {
      "zh-Hant": "電商網紅行銷服務 | 導購內容、素材與轉換節奏",
      "zh-Hans": "电商网红营销服务 | 导购内容、素材与转化节奏",
      en: "Ecommerce Influencer Marketing Service | Content, Assets, and Conversion Flow"
    },
    description: {
      "zh-Hant": "電商網紅行銷服務協助品牌安排導購內容、檔期溝通、折扣資訊、素材授權與上刊追蹤，讓創作者合作能接到商品頁與促銷節奏。",
      "zh-Hans": "电商网红营销服务协助品牌安排导购内容、档期沟通、折扣信息、素材授权与发布追踪，让创作者合作能接到商品页与促销节奏。",
      en: "Ecommerce influencer marketing service for shoppable content, launch timing, promotion details, usage rights, and publishing follow-up that connects creator work to product pages."
    },
    intro: {
      "zh-Hant": "電商合作不能只看曝光。產品頁、庫存、優惠碼、投放素材與客服承接都會影響轉換。榛菓協助把創作者內容放進品牌可執行的導購流程。",
      "zh-Hans": "电商合作不能只看曝光。产品页、库存、优惠码、投放素材与客服承接都会影响转化。榛果协助把创作者内容放进品牌可执行的导购流程。",
      en: "Ecommerce collaborations are not only about reach. Product pages, inventory, promo codes, paid assets, and customer support all affect conversion. Zhenguo fits creator content into an executable commerce flow."
    },
    faqOne: {
      "zh-Hant": ["電商網紅合作可以保證銷售嗎？", "不能保證銷售，但可以在合作前先確認商品頁、優惠資訊、內容授權與投放承接，降低轉換斷點。"],
      "zh-Hans": ["电商网红合作可以保证销售吗？", "不能保证销售，但可以在合作前先确认商品页、优惠信息、内容授权与投放承接，降低转化断点。"],
      en: ["Can ecommerce creator collaborations guarantee sales?", "No, but product pages, promotions, usage rights, and paid-media handoff can be aligned beforehand to reduce conversion gaps."]
    }
  },
  {
    slug: "consumer-electronics-influencer-marketing",
    name: {
      "zh-Hant": "3C／家電網紅行銷",
      "zh-Hans": "3C／家电网红营销",
      en: "Consumer Electronics Influencer Marketing"
    },
    title: {
      "zh-Hant": "3C／家電網紅行銷服務 | 開箱、實測與功能說明",
      "zh-Hans": "3C／家电网红营销服务 | 开箱、实测与功能说明",
      en: "Consumer Electronics Influencer Marketing | Unboxing, Testing, and Product Education"
    },
    description: {
      "zh-Hant": "3C／家電網紅行銷服務協助品牌以開箱、實測、使用教學與生活情境解釋產品功能，管理創作者篩選、借測或寄樣、審稿與素材授權。",
      "zh-Hans": "3C／家电网红营销服务协助品牌以开箱、实测、使用教学与生活情境解释产品功能，管理创作者筛选、借测或寄样、审核与素材授权。",
      en: "Consumer electronics influencer marketing service for unboxing, hands-on testing, tutorials, and lifestyle use cases, including creator screening, loaner or sample handling, review, and usage rights."
    },
    intro: {
      "zh-Hant": "3C 與家電的合作重點是把規格轉成使用者聽得懂的差異。榛菓會依產品複雜度、目標受眾與內容深度，安排適合做實測或教學的創作者。",
      "zh-Hans": "3C 与家电的合作重点是把规格转成使用者听得懂的差异。榛果会依产品复杂度、目标受众与内容深度，安排适合做实测或教学的创作者。",
      en: "For electronics and appliances, the job is to turn specifications into differences users can understand. Zhenguo selects creators suited to testing or education by product complexity, audience, and required depth."
    },
    faqOne: {
      "zh-Hant": ["3C／家電適合短影音還是 YouTube 評測？", "取決於產品是否需要深度解釋。功能單純可用短影音建立記憶點；需要比較、安裝或長期實測時，較適合長影音或多階段內容。"],
      "zh-Hans": ["3C／家电适合短视频还是 YouTube 评测？", "取决于产品是否需要深度解释。功能单纯可用短视频建立记忆点；需要比较、安装或长期实测时，较适合长视频或多阶段内容。"],
      en: ["Should electronics use short video or YouTube reviews?", "It depends on explanation depth. Simple features can use short video for recall; products needing comparison, installation, or longer testing fit long-form or staged content better."]
    },
    detailTitle: { en: "Consumer electronics influencer campaign planning" },
    detailCards: {
      en: [
        ["Illustrative campaign structures, not claimed results", "A launch may use a small creator set for a hands-on explanation, a wider set for distinct use cases, or staged short- and long-form content. The right structure depends on the product, retail path, review capacity, and rights required; these are planning examples, not past-client results."],
        ["Creator selection for electronics", "Screen for the ability to explain the category accurately, demonstrate the relevant setup or use case, reach the intended buyer context, and deliver reliably. A large audience alone does not prove that a creator can test, compare, or teach the product well."],
        ["Deliverables and rights", "Confirm the format, mandatory product facts, loaner or sample return process, draft checkpoints, live link, source-file need, and any brand, website, or paid-media usage separately. Original publishing does not automatically include reuse rights."],
        ["Taiwan and Japan execution", "Keep the market plan separate: localized product materials, shipping, retail links, working language, disclosure, and customer support should be ready for each market. Local requirements and product claims need confirmation with the appropriate local specialists."],
        ["Electronics launch timeline", "Work backward from the launch date: lock product readiness and the brief first, then creator screening, shipping or loaner handling, testing time, draft review, publishing, and post-launch asset or link collection. Do not schedule a publish date before the product can be experienced as intended."],
        ["Common launch failure points", "Typical avoidable failures include sending incomplete specifications, changing firmware or availability after a creator starts testing, treating product delivery as content approval, and negotiating paid use only after publishing."],
        ["Brand preparation checklist", "Prepare the product version, supported facts and restricted claims, setup instructions, comparison boundaries, retail destination, stock and launch timing, review owner, customer-support route, and any known rights requirement before outreach."]
      ]
    }
  },
  {
    slug: "health-supplement-influencer-marketing",
    name: {
      "zh-Hant": "保健食品網紅行銷",
      "zh-Hans": "保健食品网红营销",
      en: "Health Supplement Influencer Marketing"
    },
    title: {
      "zh-Hant": "保健食品網紅行銷服務 | 日常情境、口碑內容與合規溝通",
      "zh-Hans": "保健食品网红营销服务 | 日常情境、口碑内容与合规沟通",
      en: "Health Supplement Influencer Marketing | Everyday Context and Compliant Creator Content"
    },
    description: {
      "zh-Hant": "保健食品網紅行銷服務協助品牌把成分、食用方式與日常情境轉成創作者內容，並在合作前整理禁用表述、審稿重點與素材授權。",
      "zh-Hans": "保健食品网红营销服务协助品牌把成分、食用方式与日常情境转成创作者内容，并在合作前整理禁用表述、审核重点与素材授权。",
      en: "Health supplement influencer marketing service that turns ingredients, usage, and everyday context into creator content while aligning prohibited claims, review priorities, and usage rights upfront."
    },
    intro: {
      "zh-Hant": "保健食品合作要同時兼顧信任感與表述界線。榛菓會先整理產品可說與不可說的重點，再依受眾與內容風格安排適合的創作者與審稿節奏。",
      "zh-Hans": "保健食品合作要同时兼顾信任感与表述边界。榛果会先整理产品可说与不可说的重点，再依受众与内容风格安排适合的创作者与审核节奏。",
      en: "Supplement campaigns need both trust and clear claim boundaries. Zhenguo first aligns what can and cannot be said, then matches suitable creators and review timing to the audience and content style."
    },
    faqOne: {
      "zh-Hant": ["保健食品合作如何避免內容誇大？", "合作前應提供成分、可用表述、禁用詞與審稿流程；內容可聚焦日常使用感與產品資訊，不把創作者內容寫成醫療承諾。"],
      "zh-Hans": ["保健食品合作如何避免内容夸大？", "合作前应提供成分、可用表述、禁用词与审核流程；内容可聚焦日常使用感与产品信息，不把创作者内容写成医疗承诺。"],
      en: ["How can supplement creator content avoid exaggerated claims?", "Provide ingredients, approved wording, prohibited terms, and a review process before work begins. Content can focus on everyday experience and product information, not medical promises."]
    }
  },
  {
    slug: "japan-koc-marketing",
    name: {
      "zh-Hant": "日本 KOC 行銷",
      "zh-Hans": "日本 KOC 营销",
      en: "Japan KOC Marketing"
    },
    title: {
      "zh-Hant": "日本 KOC 行銷服務 | 在地口碑與短影音素材測試",
      "zh-Hans": "日本 KOC 营销服务 | 在地口碑与短视频素材测试",
      en: "Japan KOC Marketing Service | Local Word of Mouth and Short-Video Testing"
    },
    description: {
      "zh-Hant": "日本 KOC 行銷服務協助品牌依品類、平台與內容語境篩選日本微型創作者，安排寄樣、洽談、內容審核與上刊整理。",
      "zh-Hans": "日本 KOC 营销服务协助品牌依品类、平台与内容语境筛选日本微型创作者，安排寄样、洽谈、内容审核与发布整理。",
      en: "Japan KOC marketing service for screening Japanese micro creators by category, platform, and content context, with seeding, negotiation, review, and publishing records."
    },
    intro: {
      "zh-Hant": "日本 KOC 合作重點在於內容的在地語氣、寄樣節奏與溝通細節。榛菓協助品牌先確認商品資訊與審稿規則，再安排可執行的人選與內容方向。",
      "zh-Hans": "日本 KOC 合作重点在于内容的在地语气、寄样节奏与沟通细节。榛果协助品牌先确认商品信息与审核规则，再安排可执行的人选与内容方向。",
      en: "Japan KOC work depends on local content tone, seeding rhythm, and communication detail. Zhenguo aligns product information and review rules before arranging practical creator options and content direction."
    },
    faqOne: {
      "zh-Hant": ["日本 KOC 合作前品牌要準備什麼？", "建議先準備日文或可翻譯的產品資訊、寄樣方式、活動檔期、預算區間與可接受的內容表述。"],
      "zh-Hans": ["日本 KOC 合作前品牌要准备什么？", "建议先准备日文或可翻译的产品信息、寄样方式、活动档期、预算区间与可接受的内容表述。"],
      en: ["What should a brand prepare before Japan KOC work?", "Prepare Japanese or translatable product information, seeding method, campaign timing, budget range, and acceptable content wording."]
    }
  },
  {
    slug: "korea-koc-marketing",
    name: {
      "zh-Hant": "韓國 KOC 行銷",
      "zh-Hans": "韩国 KOC 营销",
      en: "Korea KOC Marketing"
    },
    title: {
      "zh-Hant": "韓國 KOC 行銷服務 | 內容口碑與在地創作者合作",
      "zh-Hans": "韩国 KOC 营销服务 | 内容口碑与在地创作者合作",
      en: "Korea KOC Marketing Service | Local Creator Content and Word of Mouth"
    },
    description: {
      "zh-Hant": "韓國 KOC 行銷服務協助品牌依內容風格、受眾與合作可行性篩選韓國微型創作者，管理洽談、寄樣、審稿與發布追蹤。",
      "zh-Hans": "韩国 KOC 营销服务协助品牌依内容风格、受众与合作可行性筛选韩国微型创作者，管理洽谈、寄样、审核与发布追踪。",
      en: "Korea KOC marketing service for selecting Korean micro creators by content style, audience, and execution fit, with negotiation, seeding, review, and publishing follow-up."
    },
    intro: {
      "zh-Hant": "韓國 KOC 合作適合先以多個內容角度測試品牌在地語境。榛菓會將產品賣點、寄樣條件、內容重點與審稿節奏整理成創作者可理解的合作方向。",
      "zh-Hans": "韩国 KOC 合作适合先以多个内容角度测试品牌在地语境。榛果会将产品卖点、寄样条件、内容重点与审核节奏整理成创作者可理解的合作方向。",
      en: "Korea KOC work can test multiple content angles before a brand scales. Zhenguo turns product value, seeding conditions, key messages, and review timing into a brief creators can execute."
    },
    faqOne: {
      "zh-Hant": ["韓國 KOC 與韓國 KOL 的合作差異是什麼？", "KOC 通常更適合累積多元使用情境與口碑素材；KOL 則較適合需要較強個人影響力、特定內容定位或大型合作檔期的專案。"],
      "zh-Hans": ["韩国 KOC 与韩国 KOL 的合作差异是什么？", "KOC 通常更适合累积多元使用情境与口碑素材；KOL 则较适合需要较强个人影响力、特定内容定位或大型合作档期的项目。"],
      en: ["How do Korea KOC and Korea KOL collaborations differ?", "KOCs are often better for varied usage contexts and word-of-mouth assets. KOLs fit projects needing stronger individual reach, specific content positioning, or larger campaign timing."]
    }
  }
];

const caseStudies = [
  {
    slug: "liming-weiquan-cheer",
    image: "web-assets/game-liming-cheer.webp",
    relatedServices: ["kol-marketing", "gaming-influencer-marketing", "tiktok-influencer-marketing", "tiktok-koc-marketing"],
    title: {
      "zh-Hant": "黎明再現 x 味全龍啦啦隊",
      "zh-Hans": "黎明再现 x 味全龙啦啦队",
      en: "Liming Reappearance x Wei Chuan Dragons Cheerleaders"
    },
    summary: {
      "zh-Hant": "以啦啦隊與遊戲題材建立話題連結，讓活動素材能自然進入社群討論。",
      "zh-Hans": "以啦啦队与游戏题材建立话题连接，让活动素材能自然进入社交讨论。",
      en: "A cheerleading and game collaboration designed to bring campaign assets into natural social conversation."
    },
    content: {
      "zh-Hant": ["《黎明再現》需要以具娛樂性與辨識度的合作素材，為遊戲活動建立社群聲量。", "讓遊戲活動資訊不只被看見，也能透過粉絲熟悉的角色與互動情境被討論。", "遊戲訊息需要在不犧牲活動感的前提下，進入受眾熟悉的內容語境。", "以啦啦隊合作為切點，兼顧社群辨識度、現場感與受眾可參與性。", "以人物互動、活動氛圍與遊戲主題為主軸，避免把內容做成單向廣告。", "協調合作條件、內容方向、素材確認與發布節奏，讓各方在同一專案節點推進。", "交付合作素材、上刊連結與執行整理；復盤重點放在可延伸的話題角度與後續素材使用。"],
      "zh-Hans": ["《黎明再现》需要以具娱乐性与辨识度的合作素材，为游戏活动建立社交声量。", "让游戏活动资讯不只被看见，也能透过粉丝熟悉的角色与互动情境被讨论。", "游戏讯息需要在不牺牲活动感的前提下，进入受众熟悉的内容语境。", "以啦啦队合作为切点，兼顾社交辨识度、现场感与受众可参与性。", "以人物互动、活动氛围与游戏主题为主轴，避免把内容做成单向广告。", "协调合作条件、内容方向、素材确认与发布时间，让各方在同一项目节点推进。", "交付合作素材、发布链接与执行整理；复盘重点放在可延伸的话题角度与后续素材使用。"],
      en: ["Liming Reappearance needed recognizable, entertainment-led collaboration assets to create momentum for a game campaign.", "Make the campaign information visible and discussable through a familiar fan-facing context.", "The game message needed to enter a native content context without losing campaign energy.", "Cheerleaders were selected for strong social recognition, live-event energy, and audience participation potential.", "The content focused on character interaction, campaign atmosphere, and the game theme instead of a one-way advertisement.", "Zhenguo coordinated collaboration terms, content direction, asset checks, and publishing timing around shared project milestones.", "Deliverables included campaign assets, publishing links, and an execution summary. The review focused on reusable conversation angles and future asset use."]
    }
  },
  {
    slug: "korea-kol-goodme",
    image: "web-assets/case-goodme-korean-kol.webp",
    relatedServices: ["kol-marketing", "overseas-influencer-marketing", "korea-influencer-marketing", "korea-koc-marketing", "food-influencer-marketing", "instagram-kol-collaboration"],
    title: {
      "zh-Hant": "韓國 KOL x 古茗飲料",
      "zh-Hans": "韩国 KOL x 古茗饮料",
      en: "Korean KOL x Goodme Tea"
    },
    summary: {
      "zh-Hant": "以韓國創作者實訪門市，把旅遊動線、飲品體驗與社群內容串成可理解的品牌故事。",
      "zh-Hans": "以韩国创作者实访门店，把旅行路线、饮品体验与社交内容串成可理解的品牌故事。",
      en: "A Korean creator store visit that connected travel context, drink experience, and social storytelling into a clear brand narrative."
    },
    content: {
      "zh-Hant": ["古茗希望讓海外受眾更容易理解中國茶飲品牌的門市與產品體驗。", "以韓國市場的創作者內容，建立可感知的門市體驗與品牌認知。", "餐飲內容若只描述產品，很難讓陌生市場理解到店的理由與消費情境。", "選擇能把旅遊、城市探索與日常飲品體驗自然串連的韓國創作者。", "以實訪、飲品選擇、門市情境與個人感受為內容線索，保留創作者自身敘事。", "管理溝通、到店安排、重點確認與上刊追蹤，讓素材與合作節奏可被品牌端掌握。", "交付上刊內容與連結整理；復盤重點是海外創作者如何替在地門市補足品牌情境。"],
      "zh-Hans": ["古茗希望让海外受众更容易理解中国茶饮品牌的门店与产品体验。", "以韩国市场的创作者内容，建立可感知的门店体验与品牌认知。", "餐饮内容若只描述产品，很难让陌生市场理解到店的理由与消费情境。", "选择能把旅行、城市探索与日常饮品体验自然串连的韩国创作者。", "以实访、饮品选择、门店情境与个人感受为内容线索，保留创作者自身叙事。", "管理沟通、到店安排、重点确认与发布追踪，让素材与合作节奏可被品牌端掌握。", "交付发布内容与链接整理；复盘重点是海外创作者如何替在地门店补足品牌情境。"],
      en: ["Goodme Tea wanted overseas audiences to better understand the store and product experience of a Chinese tea brand.", "Use Korean creator content to create a tangible store experience and brand understanding in the Korean market.", "Food content that only describes a product rarely explains why a new audience would visit a store.", "A Korean creator who could naturally connect travel, city exploration, and everyday drink experiences was selected.", "The content used the visit, drink selection, store context, and personal response as its narrative thread while keeping the creator's own voice.", "Zhenguo managed communication, visit arrangements, key-message checks, and publishing follow-up so the brand could follow the campaign rhythm.", "Deliverables included published content and a link summary. The review focused on how overseas creators can add local context for physical stores."]
    },
    detail: {
      "zh-Hant": {
        summaryTitle: "專案摘要", keyLabel: "關鍵判斷", keyDecision: "飲料品牌進入陌生市場時，門市、選飲與個人感受必須先成為一段可信的到店故事；創作者不是只負責露出產品。",
        backgroundTitle: "背景與目標", background: "古茗希望讓韓國受眾理解中國茶飲品牌的門市與產品體驗，而不是只看到一杯飲品。", objective: "以可感知的實訪內容，建立品牌、城市動線與日常飲用情境之間的第一層連結。",
        challengeTitle: "陌生市場的內容難點", challenge: "餐飲內容若只有品項描述，受眾很難理解為何要進店、現場會遇見什麼，或這杯飲品如何進入旅遊與生活節奏。",
        selectionTitle: "創作者篩選維度", selection: ["旅遊、城市探索與餐飲飲品內容能自然相容。", "能把到店過程與個人感受說成完整敘事，而非只念賣點。", "到店拍攝、時間安排與現場溝通具可行性。", "近期內容、合作表現與品牌安全可被事前檢視。"],
        storyTitle: "實訪內容線索", story: [["01", "到店理由", "先說清楚旅程、城市探索或日常行程中的到店原因。"], ["02", "選飲與門市體驗", "以選擇過程、空間與服務感受補足產品以外的情境。"], ["03", "個人感受", "保留創作者自己的語氣與評價，不把內容做成硬性廣告。"]],
        timelineTitle: "執行節點與檢查清單", timeline: [["門市與品項", "確認可到店的時間、門市資訊與可介紹的飲品內容。"], ["Brief 與拍攝", "對齊必要訊息、拍攝範圍、不可誤導的描述與現場安排。"], ["審稿與標示", "確認內容重點、商業合作標示與修改窗口。"], ["上刊與交付", "整理上刊連結、授權狀態與可供後續使用的交付紀錄。"]],
        deliveryTitle: "交付與可複用學習", delivery: "本案以內容與連結整理作為結案基礎。可複用的學習不在於套用單一話術，而是先把海外創作者的到店理由、內容節奏與品牌訊息放進同一份可執行的 brief。",
        disclosure: "本頁未公開沒有可追溯證據支持的曝光、銷售、排名或費用數字；不以空白數字卡取代實際交付說明。", guideLabel: "飲料品牌決策指南", guideCta: "閱讀飲料品牌 KOL 行銷指南"
      },
      "zh-Hans": {
        summaryTitle: "项目摘要", keyLabel: "关键判断", keyDecision: "饮料品牌进入陌生市场时，门店、选饮与个人感受必须先成为可信的到店故事；创作者不只是负责露出产品。",
        backgroundTitle: "背景与目标", background: "古茗希望让韩国受众理解中国茶饮品牌的门店与产品体验，而不只是看到一杯饮品。", objective: "以可感知的实访内容，建立品牌、城市路线与日常饮用情境之间的第一层连结。",
        challengeTitle: "陌生市场的内容难点", challenge: "餐饮内容若只有品项描述，受众很难理解为何进店、现场会遇见什么，或这杯饮品如何进入旅行与生活节奏。",
        selectionTitle: "创作者筛选维度", selection: ["旅行、城市探索与餐饮饮品内容能够自然相容。", "能把到店过程与个人感受说成完整叙事，而非只念卖点。", "到店拍摄、时间安排与现场沟通具可行性。", "近期内容、合作表现与品牌安全可在事前检视。"],
        storyTitle: "实访内容线索", story: [["01", "到店理由", "先说明旅行、城市探索或日常行程中的到店原因。"], ["02", "选饮与门店体验", "以选择过程、空间与服务感受补足产品以外的情境。"], ["03", "个人感受", "保留创作者自己的语气与评价，不把内容做成硬性广告。"]],
        timelineTitle: "执行节点与检查清单", timeline: [["门店与品项", "确认可到店的时间、门店资讯与可介绍的饮品内容。"], ["Brief 与拍摄", "对齐必要讯息、拍摄范围、不可误导的描述与现场安排。"], ["审核与标示", "确认内容重点、商业合作标示与修改窗口。"], ["发布与交付", "整理发布链接、授权状态与可供后续使用的交付记录。"]],
        deliveryTitle: "交付与可复用学习", delivery: "本案以内容与链接整理作为结案基础。可复用的学习不在于套用单一话术，而是先把海外创作者的到店理由、内容节奏与品牌讯息放进同一份可执行的 brief。",
        disclosure: "本页未公开没有可追溯证据支持的曝光、销售、排名或费用数字；不以空白数字卡取代实际交付说明。", guideLabel: "饮料品牌决策指南", guideCta: "阅读饮料品牌 KOL 营销指南"
      },
      en: {
        summaryTitle: "Project summary", keyLabel: "Key judgment", keyDecision: "For a beverage brand entering an unfamiliar market, the store, drink choice, and personal response need to form a credible visit story. A creator is not only there to show the product.",
        backgroundTitle: "Background and objective", background: "Goodme Tea wanted Korean audiences to understand the store and product experience of a Chinese tea brand, not simply see a drink.", objective: "Use a tangible store visit to make an initial connection between the brand, city context, and everyday drinking occasion.",
        challengeTitle: "The unfamiliar-market challenge", challenge: "When food content only describes a menu item, an unfamiliar audience has little reason to visit, little sense of the store, and no connection to a travel or everyday routine.",
        selectionTitle: "Creator screening dimensions", selection: ["Travel, city exploration, and food-and-drink content fit naturally together.", "Can turn a visit and personal response into a coherent story instead of reciting selling points.", "Can realistically coordinate the store visit, filming timing, and on-site communication.", "Recent content, collaboration reliability, and brand-safety fit can be reviewed in advance."],
        storyTitle: "Store-visit content cues", story: [["01", "Reason to visit", "Start with a credible reason for the stop within travel, city exploration, or a daily route."], ["02", "Drink choice and store experience", "Use the selection process, space, and service experience to give the product context."], ["03", "Personal response", "Keep the creator's own tone and opinion instead of turning the content into a hard sell."]],
        timelineTitle: "Execution checkpoints", timeline: [["Store and menu", "Confirm visit timing, store details, and drinks that can be introduced accurately."], ["Brief and filming", "Align required information, filming scope, non-misleading language, and on-site arrangements."], ["Review and disclosure", "Confirm key messages, commercial disclosure, and the revision window."], ["Publish and handover", "Record live links, rights status, and reusable delivery records."]],
        deliveryTitle: "Deliverables and reusable learning", delivery: "The close-out is grounded in the published content and link record. The reusable lesson is not a fixed script: align the creator's reason to visit, story rhythm, and brand information in one workable brief.",
        disclosure: "This page does not publish reach, sales, ranking, or fee figures without traceable supporting evidence. Empty metric cards are not a substitute for delivery detail.", guideLabel: "Beverage brand decision guide", guideCta: "Read the beverage brand KOL marketing guide"
      }
    }
  },
  {
    slug: "camay-curling-iron",
    image: "web-assets/case-camay-curling-iron.webp",
    relatedServices: ["kol-marketing", "ugc-content-creation", "tiktok-influencer-marketing", "tiktok-koc-marketing", "instagram-influencer-marketing", "beauty-influencer-marketing"],
    title: {
      "zh-Hant": "凱夢捲髮棒",
      "zh-Hans": "凯梦卷发棒",
      en: "Camay Hair Curler"
    },
    summary: {
      "zh-Hant": "以男性造型需求切入，透過創作者實測與功能拆解，讓產品賣點被看懂。",
      "zh-Hans": "以男性造型需求切入，透过创作者实测与功能拆解，让产品卖点被看懂。",
      en: "Creator testing and feature breakdowns framed the product around men's styling needs, making the product benefits easier to understand."
    },
    content: {
      "zh-Hant": ["凱夢需要以更具體的使用情境，說明捲髮棒在男性日常造型中的價值。", "讓受眾理解髮根、瀏海與快速加熱等功能，並降低嘗試造型工具的門檻。", "美髮工具的規格本身不容易被感知，內容需要把功能轉為使用前後的具體差異。", "選擇能自然示範男性造型過程、並以實測方式說明產品的創作者。", "用日常整理、步驟拆解與重點功能呈現，讓內容既保有個人感，也有可理解的產品資訊。", "協助確認內容重點、產品資訊、素材檢查與發布節點，降低功能表述與使用示範的落差。", "交付短影音與社群素材整理；復盤重點是哪些實測畫面最能承接後續廣告與社群再利用。"],
      "zh-Hans": ["凯梦需要以更具体的使用情境，说明卷发棒在男性日常造型中的价值。", "让受众理解发根、刘海与快速加热等功能，并降低尝试造型工具的门槛。", "美发工具的规格本身不容易被感知，内容需要把功能转为使用前后的具体差异。", "选择能自然示范男性造型过程、并以实测方式说明产品的创作者。", "用日常整理、步骤拆解与重点功能呈现，让内容既保有个人感，也有可理解的产品资讯。", "协助确认内容重点、产品资讯、素材检查与发布节点，降低功能表述与使用示范的落差。", "交付短视频与社交素材整理；复盘重点是哪些实测画面最能承接后续广告与社交再利用。"],
      en: ["Camay needed a more tangible use case to explain the value of its curling iron in men's everyday styling.", "Help audiences understand root volume, bangs, and fast-heating benefits while reducing the barrier to trying a styling tool.", "Tool specifications are not inherently easy to feel, so the content needed to turn features into visible before-and-after differences.", "A creator able to naturally demonstrate men's styling and explain the product through real testing was selected.", "Everyday grooming, step-by-step use, and key features were combined so the content kept a personal voice while explaining the product clearly.", "Zhenguo aligned key messages, product information, asset checks, and publishing milestones to reduce the gap between technical claims and demonstrations.", "Deliverables included short-form and social assets. The review focused on which testing scenes could support later advertising and social reuse."]
    }
  }
];

const caseUi = {
  "zh-Hant": {
    home: "首頁", cases: "案例", readCase: "閱讀完整案例", relatedServices: "相關服務頁",
    labels: ["專案背景", "品牌目標", "市場難點", "創作者選擇邏輯", "內容策略", "執行過程", "交付與復盤"],
    ctaTitle: "有相似的合作需求？", ctaBody: "提交市場、預算與時程，我們會整理第一版合作方向。", cta: "立即取得初步合作建議"
  },
  "zh-Hans": {
    home: "首页", cases: "案例", readCase: "阅读完整案例", relatedServices: "相关服务页",
    labels: ["项目背景", "品牌目标", "市场难点", "创作者选择逻辑", "内容策略", "执行过程", "交付与复盘"],
    ctaTitle: "有相似的合作需求？", ctaBody: "提交市场、预算与时程，我们会整理第一版合作方向。", cta: "立即获取初步合作建议"
  },
  en: {
    home: "Home", cases: "Case Studies", readCase: "Read the full case", relatedServices: "Related Service Pages",
    labels: ["Project Background", "Brand Objective", "Market Challenge", "Creator Selection Logic", "Content Strategy", "Execution", "Deliverables and Review"],
    ctaTitle: "Have a similar campaign need?", ctaBody: "Share your market, budget, and timing and we will organize an initial direction.", cta: "Get Initial Campaign Advice"
  }
};

const serviceUi = {
  ja: {
    home: "公式サイト（英語）",
    services: "サービス（英語）",
    eyebrow: "台湾向けクリエイター施策",
    overviewTitle: "サービス概要",
    decisionTitle: "ご相談から納品までに確認すること",
    decisionFitTitle: "施策が適しているケース",
    decisionDeliverablesTitle: "主な納品物",
    decisionPrepareTitle: "ご相談時に共有いただきたい情報",
    deliverablesBody: "ご依頼範囲に応じて、候補者と選定理由、起用条件、原稿・動画の確認記録、投稿URL、納品素材、広告や二次利用の許諾状況をまとめます。",
    preparationBody: "商品資料、台湾での販売先、予算、希望時期、サンプルの提供可否、表現上の注意点をご共有ください。広告を予定している場合は、配信アカウントと素材の利用範囲も確認します。",
    processTitle: "施策の流れ",
    faqTitle: "よくある質問",
    ctaTitle: "台湾でのTikTok施策について相談する",
    ctaBody: "対象商品と台湾での販売先、公開希望時期をお知らせください。条件に応じて、投稿内容やクリエイターの起用方針をご提案します。",
    ctaPrimary: "お問い合わせ（英語フォーム）",
    ctaSecondary: "台湾施策の実務ガイド"
  },
  "zh-Hant": {
    home: "首頁",
    services: "服務",
    brandSmall: "海內外創作者行銷專案團隊",
    eyebrow: "創作者行銷服務",
    overviewTitle: "服務介紹",
    decisionTitle: "合作判斷與交付",
    decisionFitTitle: "這個服務適合什麼情況？",
    decisionDeliverablesTitle: "你會收到什麼？",
    decisionPrepareTitle: "開始前先確認什麼？",
    deliverablesBody: "依專案範圍，常見交付包含創作者候選方向、推薦理由、合作條件與報價整理、內容重點、審稿記錄、上刊連結與素材／授權狀態。",
    preparationBody: "先準備產品資訊、目標市場、預算區間、預計上線時間、可寄樣方式，以及可接受的內容與審稿規則；這些條件會直接影響人選與時程。",
    faqFitSuffix: "適合什麼情況？",
    faqDeliverablesSuffix: "通常會交付什麼？",
    faqPrepareSuffix: "開始前要先確認什麼？",
    processTitle: "合作流程",
    faqTitle: "常見問題",
    caseStudiesTitle: "相關案例",
    ctaTitle: "想先確認這個服務是否適合你的品牌？",
    ctaBody: "提交市場、預算與時程，我們會依專案條件整理第一版合作方向。",
    ctaPrimary: "立即取得初步合作建議",
    ctaSecondary: "查看相關案例",
    steps: ["需求與市場確認", "創作者篩選", "合作洽談與寄樣", "內容審核與發布", "成效追蹤與下一步"],
  },
  "zh-Hans": {
    home: "首页",
    services: "服务",
    brandSmall: "海内外创作者营销项目团队",
    eyebrow: "创作者营销服务",
    overviewTitle: "服务介绍",
    decisionTitle: "合作判断与交付",
    decisionFitTitle: "这项服务适合什么情况？",
    decisionDeliverablesTitle: "你会收到什么？",
    decisionPrepareTitle: "开始前先确认什么？",
    deliverablesBody: "依项目范围，常见交付包含创作者候选方向、推荐理由、合作条件与报价整理、内容重点、审核记录、发布链接与素材／授权状态。",
    preparationBody: "先准备产品信息、目标市场、预算区间、预计上线时间、可寄样方式，以及可接受的内容与审核规则；这些条件会直接影响人选与时程。",
    faqFitSuffix: "适合什么情况？",
    faqDeliverablesSuffix: "通常会交付什么？",
    faqPrepareSuffix: "开始前要先确认什么？",
    processTitle: "合作流程",
    faqTitle: "常见问题",
    caseStudiesTitle: "相关案例",
    ctaTitle: "想先确认这项服务是否适合你的品牌？",
    ctaBody: "提交市场、预算与时程，我们会依项目条件整理第一版合作方向。",
    ctaPrimary: "立即获取初步合作建议",
    ctaSecondary: "查看相关案例",
    steps: ["需求与市场确认", "创作者筛选", "合作洽谈与寄样", "内容审核与发布", "成效追踪与下一步"],
  },
  en: {
    home: "Home",
    services: "Services",
    brandSmall: "Domestic & Overseas Creator Marketing Project Team",
    eyebrow: "Creator Marketing Project Management",
    overviewTitle: "Service Overview",
    decisionTitle: "Decision Guide and Deliverables",
    decisionFitTitle: "When does this service fit?",
    decisionDeliverablesTitle: "What will you receive?",
    decisionPrepareTitle: "What should be confirmed first?",
    deliverablesBody: "Depending on scope, common deliverables include creator directions, recommendation rationale, collaboration terms and quote tracking, content priorities, review records, publishing links, and asset or usage-rights status.",
    preparationBody: "Prepare product information, target market, budget range, launch timing, sample availability, and acceptable content and review rules. These conditions directly affect creator options and timing.",
    faqFitSuffix: "When does it fit?",
    faqDeliverablesSuffix: "What does it usually deliver?",
    faqPrepareSuffix: "What should be confirmed before starting?",
    processTitle: "Collaboration Workflow",
    faqTitle: "Frequently Asked Questions",
    caseStudiesTitle: "Related Case Studies",
    ctaTitle: "Want to check whether this service fits your brand?",
    ctaBody: "Share your market, budget, and timing. We will organize an initial direction based on the project conditions.",
    ctaPrimary: "Get Initial Campaign Advice",
    ctaSecondary: "View Related Cases",
    steps: ["Brief and market alignment", "Creator screening", "Negotiation and product seeding", "Content review and publishing", "Tracking and next steps"],
  }
};

const findObjectLiteral = (html, variableName) => {
  const marker = `const ${variableName} =`;
  const markerIndex = html.indexOf(marker);
  if (markerIndex === -1) throw new Error(`Cannot find ${marker}`);
  const start = html.indexOf("{", markerIndex);
  let depth = 0;
  let quote = "";
  let escaped = false;
  for (let index = start; index < html.length; index += 1) {
    const char = html[index];
    if (quote) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === quote) {
        quote = "";
      }
      continue;
    }
    if (char === "\"" || char === "'" || char === "`") {
      quote = char;
      continue;
    }
    if (char === "{") depth += 1;
    if (char === "}") {
      depth -= 1;
      if (depth === 0) return html.slice(start, index + 1);
    }
  }
  throw new Error(`Cannot parse ${variableName}`);
};

const translations = Function(`"use strict"; return (${findObjectLiteral(source, "translations")});`)();

const escapeHtml = (value) => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;");
const escapeAttr = (value) => escapeHtml(value).replace(/"/g, "&quot;");
const replaceAttr = (tag, attr, value) => {
  const safeValue = escapeAttr(value);
  const pattern = new RegExp(`${attr}="[^"]*"`);
  if (pattern.test(tag)) return tag.replace(pattern, `${attr}="${safeValue}"`);
  return tag.replace(/>$/, ` ${attr}="${safeValue}">`);
};

const localizeElements = (html, copy) => html
  .replace(/(<[^>]+data-i18n="([^"]+)"[^>]*>)([\s\S]*?)(<\/[^>]+>)/g, (match, open, key, _content, close) => {
    if (!(key in copy)) return match;
    return `${open}${copy[key]}${close}`;
  })
  .replace(/(<[^>]+data-i18n-html="([^"]+)"[^>]*>)([\s\S]*?)(<\/[^>]+>)/g, (match, open, key, _content, close) => {
    if (!(key in copy)) return match;
    return `${open}${copy[key]}${close}`;
  })
  .replace(/<[^>]+data-i18n-alt="([^"]+)"[^>]*>/g, (tag, key) => replaceAttr(tag, "alt", copy[key] || ""))
  .replace(/<[^>]+data-i18n-src="([^"]+)"[^>]*>/g, (tag, key) => replaceAttr(tag, "src", copy[key] || ""))
  .replace(/<[^>]+data-i18n-aria-label="([^"]+)"[^>]*>/g, (tag, key) => replaceAttr(tag, "aria-label", copy[key] || ""));

const faqItems = (copy) => [
  [copy.answerOneQuestion, copy.answerOneBody],
  [copy.answerTwoQuestion, copy.answerTwoBody],
  [copy.answerThreeQuestion, copy.answerThreeBody],
  [copy.answerFourQuestion, copy.answerFourBody],
  [copy.answerFiveQuestion, copy.answerFiveBody],
  [copy.answerSixQuestion, copy.answerSixBody]
];

const organizationSchema = (locale) => ({
  "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
  "@id": `${baseUrl}#organization`,
  name: locale.key === "en" ? "Zhenguo Marketing Co., Ltd." : locale.label,
  alternateName: "ZHENGUOCool",
  url: baseUrl,
  email: "contact@zhenguocool.com",
  sameAs: ["https://www.instagram.com/kolmasters_tw"],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: locale.key === "en" ? "2F.-3, No. 352, Sec. 1, Fuxing S. Rd." : "復興南路一段352號2樓之3",
      addressLocality: locale.key === "en" ? "Da'an District" : "大安區",
      addressRegion: locale.key === "en" ? "Taipei City" : "臺北市",
      addressCountry: "TW"
    },
    {
      "@type": "PostalAddress",
      streetAddress: locale.key === "en" ? "Room 2009-B050, Qianhai Champagne Building, No. 18 Free Trade West Street" : "前海合作區自貿西街18號前海香繽大廈2009-B050",
      addressLocality: locale.key === "en" ? "Nanshan District, Shenzhen" : "深圳市南山區",
      addressRegion: locale.key === "en" ? "Guangdong" : "廣東省",
      addressCountry: "CN"
    }
  ]
});

const buildHomeSchema = (copy, locale) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      ...organizationSchema(locale),
      legalName: locale.key === "en" ? "Zhenguo Marketing Co., Ltd." : "榛菓行銷有限公司",
      logo: `${baseUrl}web-assets/icons/icon-512.png`,
      description: copy.metaDescription,
      areaServed: ["Taiwan", "China", "Japan", "South Korea", "Southeast Asia", "United States"],
      knowsAbout: ["Taiwan influencer marketing", "KOL marketing", "KOC marketing", "creator screening", "creator campaign management", "content review", "usage rights"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "contact@zhenguocool.com",
        availableLanguage: ["zh-TW", "zh-CN", "en"]
      }
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}#website`,
      url: baseUrl,
      name: "ZhenguoCool",
      inLanguage: locales.map(({ htmlLang }) => htmlLang),
      publisher: { "@id": `${baseUrl}#organization` }
    },
    {
      "@type": "Service",
      "@id": `${locale.url}#service`,
      name: copy.servicesTitle,
      provider: { "@id": `${baseUrl}#organization` },
      serviceType: ["Overseas Influencer Marketing", "KOL Marketing", "TikTok Influencer Marketing", "YouTube Influencer Marketing", "Instagram Influencer Marketing"],
      areaServed: ["United States", "Japan", "South Korea", "Southeast Asia", "Taiwan"],
      description: copy.metaDescription
    },
    {
      "@type": "FAQPage",
      "@id": `${locale.url}#webpage`,
      url: locale.url,
      name: copy.metaTitle,
      inLanguage: locale.htmlLang,
      isPartOf: { "@id": `${baseUrl}#website` },
      about: { "@id": `${locale.url}#service` },
      mainEntity: faqItems(copy).map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer }
      }))
    }
  ]
});

const setLanguageLinks = (html, locale, isRoot = false) => html
  .replace(/<a ([^>]*data-lang-link="([^"]+)"[^>]*)>/g, (match, attrs, key) => {
    let nextAttrs = attrs.replace(/\saria-current="page"/g, "");
    if (!isRoot) {
      nextAttrs = nextAttrs.replace(/href="zh-tw\/"/, 'href="../zh-tw/"');
      nextAttrs = nextAttrs.replace(/href="zh-cn\/"/, 'href="../zh-cn/"');
      nextAttrs = nextAttrs.replace(/href="en\/"/, 'href="../en/"');
    }
    if (!isRoot && key === locale.key) nextAttrs += ' aria-current="page"';
    return `<a ${nextAttrs}>`;
  });

const renderHomePage = (locale, isRoot = false) => {
  const translation = translations[locale.key];
  if (!translation) throw new Error(`Missing copy for ${locale.key}`);
  const copy = locale.key === "zh-Hant" ? { ...translation, ...twCopy,
    metaTitle: isRoot ? "榛菓行銷｜台灣 KOL、KOC 網紅合作與行銷預算試算" : "台灣網紅行銷｜新品上市、門市導客與產品實測｜榛菓行銷",
    metaDescription: isRoot ? "榛菓行銷協助台灣品牌挑選 KOL 與 KOC，規劃短影音、門市體驗和新品推廣。免費試算預算，帶著企劃詢問人選與執行報價。" : "想在台灣推新品、帶動門市來客或安排產品實測？查看在地案例、免費比較三種預算配置，取得 KOL／KOC 合作方向與短影音題材。"
  } : translation;

  let html = source;
  html = html
    .replace(/--coral:\s*#e94f37;/, "--coral: #cf3f2d;")
    .replace(/--teal:\s*#0f8b8d;/, "--teal: #0d7d80;");
  // index.html is also the generated root locale, so remove prior generated guides before inserting them again.
  html = html.replace(/\s*<section id="guides" class="answers-section">[\s\S]*?<\/section>/g, "");
  html = html.replace(/<html lang="[^"]+" data-locale="[^"]+">/, `<html lang="${locale.htmlLang}" data-locale="${locale.key}">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(copy.metaTitle)}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeAttr(copy.metaDescription)}">`);
  html = html.replace(/<link rel="canonical" href="[^"]+">/, `<link rel="canonical" href="${locale.url}">`);
  html = html.replace(/<link rel="alternate" hreflang="[^"]+" href="[^"]+">(?:\s+<link rel="alternate" hreflang="[^"]+" href="[^"]+">)*/,
    homeAlternates.map(([lang, url]) => `<link rel="alternate" hreflang="${lang}" href="${url}">`).join("\n  "));
  html = html.replace(/<meta property="og:site_name" content="[^"]*">/, `<meta property="og:site_name" content="${escapeAttr(locale.label)}">`);
  html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeAttr(copy.metaTitle)}">`);
  html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeAttr(copy.metaDescription)}">`);
  html = html.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${locale.url}">`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeAttr(copy.metaTitle)}">`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeAttr(copy.metaDescription)}">`);
  html = html.replace(/<script type="application\/ld\+json" id="structured-data">[\s\S]*?<\/script>/, `<script type="application/ld+json" id="structured-data">\n${JSON.stringify(buildHomeSchema(copy, locale), null, 2)}\n  </script>`);
  html = localizeElements(html, copy);
  html = setLanguageLinks(html, locale, isRoot);
  html = html.replaceAll(`${baseUrl}careers/`, careerUrl(locale));
  html = html.replace(/href="careers\//g, `href="${careerUrl(locale)}`);
  html = html.replace("</main>", `${renderHomeGuideIndex(locale)}\n  </main>`);
  html = html.replace(/<p data-creator-recruitment-entry>[\s\S]*?<\/p>/g, "");
  if (recruitment.approved) html = html.replace("</footer>", `<p data-creator-recruitment-entry><a href="/tw-creator-recruitment/" hreflang="zh-TW">${locale.key === "en" ? "Taiwan livestream creator opportunities (Chinese)" : locale.key === "zh-Hans" ? "台湾直播主招募与合作" : "台灣直播主招募與合作"}</a></p></footer>`);

  if (locale.key === "en") {
    html = html
      .replace('<div><span>平均觀看<b>18.4K</b></span><span>平均互動率<b>4.8%</b></span><span>平均讚數<b>936</b></span><span>平均留言<b>42</b></span></div>', '<div><span>Avg. Views<b>18.4K</b></span><span>Engagement<b>4.8%</b></span><span>Avg. Likes<b>936</b></span><span>Avg. Comments<b>42</b></span></div>')
      .replace('<option>台灣</option><option>日本</option><option>韓國</option><option>美國</option><option>東南亞</option>', '<option value="台灣">Taiwan</option><option value="日本">Japan</option><option value="韓國">South Korea</option><option value="美國">United States</option><option value="東南亞">Southeast Asia</option>')
      .replace('<option>NT$50,000 以下</option><option>NT$50,000–150,000</option><option>NT$150,000–300,000</option><option>NT$300,000 以上</option>', '<option value="NT$50,000 以下">Under NT$50,000</option><option value="NT$50,000–150,000">NT$50,000–150,000</option><option value="NT$150,000–300,000">NT$150,000–300,000</option><option value="NT$300,000 以上">Over NT$300,000</option>');
  } else if (locale.key === "zh-Hans") {
    html = html
      .replace('<div><span>平均觀看<b>18.4K</b></span><span>平均互動率<b>4.8%</b></span><span>平均讚數<b>936</b></span><span>平均留言<b>42</b></span></div>', '<div><span>平均观看<b>18.4K</b></span><span>平均互动率<b>4.8%</b></span><span>平均点赞<b>936</b></span><span>平均评论<b>42</b></span></div>')
      .replace('<option>台灣</option><option>日本</option><option>韓國</option><option>美國</option><option>東南亞</option>', '<option value="台灣">台湾</option><option value="日本">日本</option><option value="韓國">韩国</option><option value="美國">美国</option><option value="東南亞">东南亚</option>');
  }

  if (!isRoot) {
    html = html
      .replace(/\s*<meta name="google-site-verification"[^>]*>\n?/, "\n")
      .replace(/(src|href)="web-assets\//g, '$1="../web-assets/')
      .replace(/srcset="web-assets\/home-modern-liming-640\.webp 640w, web-assets\/home-modern-liming-1200\.webp 1200w"/g, 'srcset="../web-assets/home-modern-liming-640.webp 640w, ../web-assets/home-modern-liming-1200.webp 1200w"');
  }
  return locale.key === "zh-Hant" ? decorateHome(html) : html;
};

const serviceUrl = (page, locale) => locale.isRoot
  ? `${baseUrl}services/${page.slug}/`
  : `${locale.url}services/${page.slug}/`;

const caseStudyUrl = (study, locale) => locale.isRoot
  ? `${baseUrl}cases/${study.slug}/`
  : `${locale.url}cases/${study.slug}/`;

const seoLocales = [rootLocale, locales[1], locales[2]];
const seoLanguage = (locale) => locale.key === "zh-Hant"
  ? { html: "zh-TW", hreflang: "zh-TW", og: "zh_TW" }
  : locale.key === "zh-Hans"
    ? { html: "zh-CN", hreflang: "zh-CN", og: "zh_CN" }
    : { html: "en", hreflang: "en", og: "en_US" };
const seoPageUrl = (page, locale) => {
  const directory = page.kind === "article" ? "insights" : "services";
  return locale.key === "zh-Hant"
    ? `${baseUrl}${directory}/${page.slug}/`
    : `${locale.url}${directory}/${page.slug}/`;
};
const seoRelativePrefix = (locale) => locale.isRoot ? "../../" : "../../../";
const seoPageAlternates = (page) => [
  ...seoLocales.map((locale) => `<link rel="alternate" hreflang="${seoLanguage(locale).hreflang}" href="${seoPageUrl(page, locale)}">`),
  `<link rel="alternate" hreflang="x-default" href="${seoPageUrl(page, rootLocale)}">`
].join("\n  ");

const careerUrl = (locale) => locale.isRoot ? `${baseUrl}careers/` : `${locale.url}careers/`;
const careerAlternates = () => [
  `<link rel="alternate" hreflang="zh-Hant" href="${careerUrl(locales[0])}">`,
  `<link rel="alternate" hreflang="zh-Hans" href="${careerUrl(locales[1])}">`,
  `<link rel="alternate" hreflang="en" href="${careerUrl(locales[2])}">`,
  `<link rel="alternate" hreflang="x-default" href="${careerUrl(rootLocale)}">`
].join("\n  ");

const homeGuideIndex = {
  "zh-Hant": { title: "決策指南", body: "用市場、執行與預算的問題，先判斷下一步該準備什麼。", read: "閱讀指南" },
  "zh-Hans": { title: "决策指南", body: "从市场、执行与预算问题开始，先判断下一步该准备什么。", read: "阅读指南" },
  en: { title: "Decision guides", body: "Start with the market, delivery, and budget questions that determine the next useful step.", read: "Read guide" }
};

const renderHomeGuideIndex = (locale) => {
  const ui = homeGuideIndex[locale.key];
  const slugs = ["taiwan-influencer-marketing-costs-2026", "how-to-choose-influencer-marketing-agency", "japan-influencer-marketing-guide-article", "beverage-kol-marketing-guide"];
  const cards = slugs.map((slug) => {
    const page = seoPhaseOnePages.find((candidate) => candidate.slug === slug);
    const copy = page.copy[locale.key];
    return `<article class="answer-card reveal"><h3>${escapeHtml(copy.h1)}</h3><p>${escapeHtml(copy.answer)}</p><a class="case-link" href="${seoPageUrl(page, locale)}" data-track-event="article_index_click" data-track-location="home-guides">${escapeHtml(ui.read)}</a></article>`;
  }).join("\n          ");
  return `<section id="guides" class="answers-section"><div class="wrap"><div class="section-head"><h2>${escapeHtml(ui.title)}</h2><p>${escapeHtml(ui.body)}</p></div><div class="answer-grid">${cards}</div></div></section>`;
};

const serviceRelativePrefix = (locale) => locale.isRoot ? "../../" : "../../../";

const caseStudyAlternates = (study) => [
  `<link rel="alternate" hreflang="zh-Hant" href="${caseStudyUrl(study, locales[0])}">`,
  `<link rel="alternate" hreflang="zh-Hans" href="${caseStudyUrl(study, locales[1])}">`,
  `<link rel="alternate" hreflang="en" href="${caseStudyUrl(study, locales[2])}">`,
  `<link rel="alternate" hreflang="x-default" href="${caseStudyUrl(study, rootLocale)}">`
].join("\n  ");

const relatedCaseStudies = (page) => caseStudies.filter((study) => study.relatedServices.includes(page.slug));

const serviceRelation = {
  "tiktok-influencer-marketing": { slug: "tiktok-koc-marketing", profile: "influencer" },
  "tiktok-koc-marketing": { slug: "tiktok-influencer-marketing", profile: "koc" },
  "youtube-influencer-marketing": { slug: "youtube-influencer-review", profile: "sponsorship" },
  "youtube-influencer-review": { slug: "youtube-influencer-marketing", profile: "review" },
  "instagram-influencer-marketing": { slug: "instagram-kol-collaboration", profile: "strategy" },
  "instagram-kol-collaboration": { slug: "instagram-influencer-marketing", profile: "execution" },
  "japan-influencer-marketing": { slug: "japan-koc-marketing", profile: "marketPlan" },
  "japan-koc-marketing": { slug: "japan-influencer-marketing", profile: "marketKoc" },
  "korea-influencer-marketing": { slug: "korea-koc-marketing", profile: "marketPlan" },
  "korea-koc-marketing": { slug: "korea-influencer-marketing", profile: "marketKoc" }
};

const relationCopy = {
  "zh-Hant": {
    influencer: (name) => ["需要單一影響力合作，還是多角度測試？", `若目標是少數創作者的影響力、主題內容或較高溝通密度，這頁較適合；若要用多位短影音創作者測試內容角度與口碑素材，請比較 ${name}。`],
    koc: (name) => ["KOC 測試和單一創作者合作怎麼選？", `若希望快速累積多個內容角度與可複用素材，這頁較適合；若需要較強的個人影響力、深度說明或單一主題合作，請比較 ${name}。`],
    sponsorship: (name) => ["YouTube 業配與評測內容怎麼選？", `若品牌需要較明確的合作訊息、主題整合或長期內容合作，這頁較適合；若核心是產品開箱、實測與使用教學，請比較 ${name}。`],
    review: (name) => ["評測合作和一般 YouTube 業配有何不同？", `這頁適合需要開箱、比較、實測或教學節奏的產品；若品牌更重視主題整合、形象合作或長期內容規劃，請比較 ${name}。`],
    strategy: (name) => ["Instagram 策略與單次 KOL 合作怎麼選？", `這頁適合需要把 Reels、貼文、限動與素材授權排成內容組合的品牌；若已明確鎖定創作者與單次合作形式，請比較 ${name}。`],
    execution: (name) => ["單次 KOL 合作與 Instagram 內容策略怎麼選？", `這頁適合已經知道希望合作的 Reels、貼文或限動形式；若需要先規劃平台內容組合、創作者配置與素材授權，請比較 ${name}。`],
    marketPlan: (name) => ["何時該選 KOC，而不是整體市場合作？", `這頁適合需要同時判斷市場、平台、KOL／KOC 配置與完整執行流程的品牌；若已確定要以多位微型創作者測試在地口碑，請比較 ${name}。`],
    marketKoc: (name) => ["何時該從 KOC 測試擴大為市場專案？", `這頁適合先用多位創作者測試內容角度與在地反應；若需要更完整的市場規劃、KOL／KOC 組合或跨平台執行，請比較 ${name}。`]
  },
  "zh-Hans": {
    influencer: (name) => ["需要单一影响力合作，还是多角度测试？", `若目标是少数创作者的影响力、主题内容或较高沟通密度，这页较适合；若要用多位短视频创作者测试内容角度与口碑素材，请比较 ${name}。`],
    koc: (name) => ["KOC 测试和单一创作者合作怎么选？", `若希望快速累积多个内容角度与可复用素材，这页较适合；若需要较强的个人影响力、深度说明或单一主题合作，请比较 ${name}。`],
    sponsorship: (name) => ["YouTube 业配与评测内容怎么选？", `若品牌需要较明确的合作信息、主题整合或长期内容合作，这页较适合；若核心是产品开箱、实测与使用教学，请比较 ${name}。`],
    review: (name) => ["评测合作和一般 YouTube 业配有何不同？", `这页适合需要开箱、比较、实测或教学节奏的产品；若品牌更重视主题整合、形象合作或长期内容规划，请比较 ${name}。`],
    strategy: (name) => ["Instagram 策略与单次 KOL 合作怎么选？", `这页适合需要把 Reels、帖文、限动与素材授权排成内容组合的品牌；若已明确锁定创作者与单次合作形式，请比较 ${name}。`],
    execution: (name) => ["单次 KOL 合作与 Instagram 内容策略怎么选？", `这页适合已经知道希望合作的 Reels、帖文或限动形式；若需要先规划平台内容组合、创作者配置与素材授权，请比较 ${name}。`],
    marketPlan: (name) => ["何时该选 KOC，而不是整体市场合作？", `这页适合需要同时判断市场、平台、KOL／KOC 配置与完整执行流程的品牌；若已确定要以多位微型创作者测试在地口碑，请比较 ${name}。`],
    marketKoc: (name) => ["何时该从 KOC 测试扩大为市场项目？", `这页适合先用多位创作者测试内容角度与在地反应；若需要更完整的市场规划、KOL／KOC 组合或跨平台执行，请比较 ${name}。`]
  },
  en: {
    influencer: (name) => ["Should you choose focused influence or multi-angle testing?", `This page fits campaigns needing a few higher-impact creators, themed content, or closer coordination. For testing content angles and word-of-mouth assets with many short-video creators, compare ${name}.`],
    koc: (name) => ["How does KOC testing differ from focused creator work?", `This page fits campaigns that need many content angles and reusable assets quickly. For stronger individual influence, deeper explanation, or a focused theme, compare ${name}.`],
    sponsorship: (name) => ["How do YouTube sponsorships differ from review content?", `This page fits clearer campaign messaging, theme integration, or longer-term content partnerships. For unboxing, testing, and tutorials, compare ${name}.`],
    review: (name) => ["How does a review differ from a standard YouTube sponsorship?", `This page fits products that need unboxing, comparison, hands-on testing, or tutorials. For themed partnerships, brand positioning, or a longer content plan, compare ${name}.`],
    strategy: (name) => ["How does an Instagram strategy differ from a single KOL collaboration?", `This page fits brands planning Reels, posts, Stories, and usage rights as a content mix. If the creator and one-off collaboration format are already clear, compare ${name}.`],
    execution: (name) => ["How does a single KOL collaboration differ from Instagram strategy?", `This page fits brands that already know the desired Reels, post, or Story format. For planning a platform mix, creator allocation, and usage rights first, compare ${name}.`],
    marketPlan: (name) => ["When should you choose KOCs instead of a broader market project?", `This page fits brands that need market, platform, KOL/KOC mix, and full execution planning together. If you have already decided to test local word of mouth with multiple micro creators, compare ${name}.`],
    marketKoc: (name) => ["When should KOC testing expand into a broader market project?", `This page fits brands testing content angles and local response through multiple creators first. For broader market planning, KOL/KOC mix, or cross-platform execution, compare ${name}.`]
  }
};

const serviceAlternates = (page) => [
  ...localizedServiceLocales(page).map((locale) => [locale.htmlLang, serviceUrl(page, locale)]),
  ["x-default", serviceUrl(page, rootLocale)]
];

const serviceDecisionGuide = (page, locale) => {
  const ui = serviceUi[locale.key];
  return [
    [ui.decisionFitTitle, page.intro[locale.key]],
    [ui.decisionDeliverablesTitle, ui.deliverablesBody],
    [ui.decisionPrepareTitle, ui.preparationBody]
  ];
};

const serviceFaqQuestions = (page, locale) => {
  const name = page.name[locale.key];
  const ui = serviceUi[locale.key];
  if (locale.key === "en") {
    return [`When does ${name} fit?`, `What does ${name} usually deliver?`, `What should be confirmed before ${name} starts?`];
  }
  return [`${name}${ui.faqFitSuffix}`, `${name}${ui.faqDeliverablesSuffix}`, `${name}${ui.faqPrepareSuffix}`];
};

const serviceFaq = (page, locale) => {
  if (locale.key === "ja") return tiktokJa.faq;
  const ui = serviceUi[locale.key];
  const [fitQuestion, deliverablesQuestion, prepareQuestion] = serviceFaqQuestions(page, locale);
  return [
    page.faqOne[locale.key],
    [fitQuestion, page.intro[locale.key]],
    [deliverablesQuestion, page.description[locale.key]],
    [prepareQuestion, ui.preparationBody]
  ];
};

const serviceComparison = (page, locale) => {
  const relation = serviceRelation[page.slug];
  if (!relation) return null;
  const relatedPage = servicePages.find((candidate) => candidate.slug === relation.slug);
  if (!relatedPage) return null;
  const [title, body] = relationCopy[locale.key][relation.profile](relatedPage.name[locale.key]);
  return { page: relatedPage, title, body };
};

const buildServiceSchema = (page, locale) => {
  const ui = serviceUi[locale.key];
  const url = serviceUrl(page, locale);
  const faqs = serviceFaq(page, locale);
  const homeUrl = locale.key === "ja" ? locales[2].url : locale.url;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(locale),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.name[locale.key],
        provider: { "@id": `${baseUrl}#organization` },
        serviceType: page.name.en,
        areaServed: locale.key === "ja" ? ["Taiwan"] : ["United States", "Japan", "South Korea", "Southeast Asia", "Taiwan"],
        description: page.description[locale.key],
        url
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.home, item: homeUrl },
          { "@type": "ListItem", position: 2, name: ui.services, item: `${homeUrl}#services` },
          { "@type": "ListItem", position: 3, name: page.name[locale.key], item: url }
        ]
      }
    ]
  };
};

const subpageNavUi = {
  "zh-Hant": { navAria: "主要導覽", services: "服務", cases: "案例", guides: "指南", products: "數據產品", careers: "人才招募" },
  "zh-Hans": { navAria: "主要导航", services: "服务", cases: "案例", guides: "指南", products: "数据产品", careers: "人才招募" },
  en: { navAria: "Main navigation", services: "Services", cases: "Cases", guides: "Guides", products: "Data Products", careers: "Careers" }
};

const renderSubpageHeader = (locale, prefix, { subtitle, ctaHref, ctaLabel, ctaAttrs = "", active = "", current = "page" }) => {
  const nav = subpageNavUi[locale.key];
  const homeHref = homePath(locale);
  const insightsHref = locale.key === "zh-Hant" ? "/insights/" : `/${locale.dir}/insights/`;
  const careersHref = locale.isRoot ? "/careers/" : `/${locale.dir}/careers/`;
  const ariaCur = (key) => active === key ? ` aria-current="${current}"` : "";
  return `<header>
    <div class="wrap nav">
      <a class="brand" href="${homeHref}"><span>${escapeHtml(locale.label)}</span><small>${escapeHtml(subtitle)}</small></a>
      <nav class="nav-links" aria-label="${escapeAttr(nav.navAria)}">
        <a href="${homeHref}#services"${ariaCur("services")}>${escapeHtml(nav.services)}</a>
        <a href="${homeHref}#cases"${ariaCur("cases")}>${escapeHtml(nav.cases)}</a>
        <a href="${insightsHref}"${ariaCur("guides")}>${escapeHtml(nav.guides)}</a>${locale.key === "zh-Hant" ? '<a href="/tools/brand-marketing/" data-track-event="product_click" data-track-location="subnav-resources">品牌工具箱</a>' : ""}
        <a href="/tools/" hreflang="zh-Hant">${escapeHtml(nav.products)}${locale.key === "en" ? " (ZH)" : locale.key === "zh-Hans" ? "（繁中）" : ""}</a>
        <a href="${careersHref}"${ariaCur("careers")}>${escapeHtml(nav.careers)}</a>
        <a class="nav-cta" href="${ctaHref}"${ctaAttrs}>${escapeHtml(ctaLabel)}</a>
      </nav>
    </div>
  </header>`;
};

const serviceCss = `
    :root { --night:#171917; --night-raised:#252822; --night-edge:#50554a; --night-muted:#c4c8b8; --chalk:#fff9eb; --gold:#f1ca67; --ink:#182d26; --muted:#515e54; --paper:#f7f4eb; --surface:#fffdf7; --line:#d9d4c5; --coral:#a93429; --teal:#395c4b; --mustard:#f1ca67; --forest:#1c3a31; --shadow:0 20px 56px rgba(23,25,23,.08); }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { margin:0; color:var(--ink); background:var(--paper); font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif; line-height:1.7; -webkit-font-smoothing:antialiased; }
    a { color:inherit; text-decoration:none; }
    :where(a,button,summary,input,select,textarea):focus-visible { outline:3px solid var(--teal); outline-offset:3px; }
    header :focus-visible, .hero :focus-visible, .cta :focus-visible { outline-color:var(--gold); }
    .wrap { width:min(1160px, calc(100% - 40px)); margin:0 auto; }
    header { border-bottom:1px solid var(--night-edge); background:var(--night); color:var(--chalk); position:sticky; top:0; z-index:20; }
    .nav { min-height:76px; display:flex; align-items:center; justify-content:space-between; gap:20px; font-weight:750; }
    .brand { display:grid; gap:4px; line-height:1.15; min-width:0; }
    .brand > span { font-size:21px; letter-spacing:-.03em; color:var(--chalk); font-weight:850; }
    .brand small { display:block; color:var(--night-muted); font-size:11px; letter-spacing:.08em; font-weight:500; }
    .nav-links { display:flex; gap:clamp(12px, 1.4vw, 22px); align-items:center; color:var(--night-muted); font-size:14px; font-weight:650; }
    .nav-links a { display:inline-flex; align-items:center; min-height:40px; white-space:nowrap; transition:color .16s ease, background-color .16s ease; }
    .nav-links a:hover, .nav-links a[aria-current="page"] { color:var(--chalk); }
    .nav-links a[aria-current="page"] { text-decoration:underline; text-decoration-color:var(--gold); text-underline-offset:6px; text-decoration-thickness:2px; }
    .nav-links .nav-cta { color:var(--night); background:var(--gold); border-radius:6px; padding:8px 16px; min-height:42px; font-weight:800; }
    .nav-links .nav-cta:hover { color:var(--night); background:#ffdd86; text-decoration:none; }
    .hero { padding:clamp(56px, 6.5vw, 92px) 0 clamp(48px, 5.5vw, 76px); background-color:var(--night); color:var(--chalk); background-image:repeating-radial-gradient(ellipse at 100% 0, transparent 0 33px, #f1ca6716 34px 35px, transparent 36px 66px); background-size:min(38vw, 530px) 192px; background-repeat:no-repeat; background-position:top right; border-bottom:1px solid var(--night-edge); }
    .eyebrow { display:inline-flex; align-items:center; gap:10px; color:var(--gold); font-weight:800; letter-spacing:.14em; text-transform:uppercase; font-size:12px; }
    .eyebrow:before { content:""; width:32px; height:2px; background:var(--gold); }
    section:not(.hero):not(.cta) .eyebrow { color:var(--teal); }
    section:not(.hero):not(.cta) .eyebrow:before { background:var(--teal); }
    h1,h2,h3,p { margin-top:0; }
    h1 { margin:18px 0 22px; max-width:920px; font-family:"Noto Serif TC","Songti TC",Georgia,"Times New Roman",serif; font-size:clamp(36px, 5vw, 66px); line-height:1.14; letter-spacing:-.025em; color:var(--chalk); text-wrap:balance; }
    h2 { font-family:"Noto Serif TC","Songti TC",Georgia,"Times New Roman",serif; font-size:clamp(26px, 3vw, 38px); line-height:1.25; letter-spacing:-.02em; margin-bottom:24px; }
    .hero p { max-width:760px; color:var(--night-muted); font-size:clamp(16px, 1.55vw, 20px); line-height:1.78; }
    .hero .updated { color:var(--night-muted); opacity:.82; font-size:13px; }
    .actions { display:flex; flex-wrap:wrap; gap:12px; margin-top:28px; }
    .button { display:inline-flex; align-items:center; justify-content:center; min-height:46px; padding:10px 20px; border-radius:6px; border:1px solid #aeb4a4; background:var(--surface); color:var(--ink); font-weight:750; font-size:15px; transition:transform .16s ease, background-color .16s ease, border-color .16s ease; }
    .button:hover { background:#ece8dc; border-color:var(--ink); transform:translateY(-1px); }
    .button.primary { color:#fff; background:var(--forest); border-color:var(--forest); }
    .button.primary:hover { background:#274e41; border-color:#274e41; color:#fff; }
    .hero .button, .cta .button { background:transparent; border-color:var(--night-edge); color:var(--chalk); }
    .hero .button:hover, .cta .button:hover { background:var(--night-raised); border-color:var(--night-muted); color:var(--chalk); }
    .hero .button.primary, .cta .button.primary { background:var(--gold); border-color:var(--gold); color:var(--night); }
    .hero .button.primary:hover, .cta .button.primary:hover { background:#ffdd86; border-color:#ffdd86; color:var(--night); }
    section { padding:clamp(54px, 6.5vw, 84px) 0; }
    .grid { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:20px; }
    .card { background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:26px; box-shadow:none; }
    .card h3 { margin-bottom:10px; font-size:21px; line-height:1.3; color:var(--ink); }
    .card p { color:var(--muted); margin:0; }
    .steps { counter-reset:step; }
    .steps .card:before { counter-increment:step; content:"0" counter(step); display:block; color:var(--teal); font-family:Georgia,"Times New Roman",serif; font-size:32px; line-height:1; margin-bottom:12px; }
    .faq { background:#eeeadf; border-block:1px solid var(--line); }
    .cta { color:var(--chalk); background:var(--night); border-top:1px solid var(--night-edge); }
    .cta h2 { color:var(--chalk); }
    .cta p { color:var(--night-muted); max-width:680px; }
    footer { padding:30px 0; border-top:1px solid var(--line); background:var(--paper); color:var(--muted); font-size:13px; }
    footer .wrap { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px; }
    footer p { margin:0; }
    .language-links { display:inline-flex; flex-wrap:wrap; gap:6px; font-size:13px; }
    .language-links a { padding:5px 10px; border-radius:5px; border:1px solid var(--line); color:var(--muted); font-weight:650; }
    .language-links a[aria-current="page"] { background:var(--night); border-color:var(--night); color:var(--gold); font-weight:800; text-decoration:none; }
    @media (max-width: 920px) { .nav { flex-wrap:wrap; padding:12px 0; min-height:64px; gap:10px 16px; } .nav-links { flex-wrap:wrap; gap:6px 14px; font-size:13px; width:100%; } .nav-links .nav-cta { margin-left:auto; padding:7px 14px; min-height:38px; } }
    @media (max-width: 760px) { .wrap { width:min(1160px, calc(100% - 32px)); } .hero { background-size:50vw 120px; } .grid { grid-template-columns:1fr; } section { padding:48px 0; } h1 { font-size:clamp(32px, 8.8vw, 44px); line-height:1.15; overflow-wrap:anywhere; } }
`;
const sectionNavCss = serviceCss.replaceAll('.nav-links a[aria-current="page"]', '.nav-links a[aria-current="location"]');

const serviceProductModules = {
  "kol-marketing": ["先整理近期內容，再決定優先洽談誰", "用相同口徑做第一輪創作者判讀", "開始 KOL 專案前，可先整理近期內容、互動與發布狀態；再把候選人帶進品牌目標、內容語境與執行條件的完整評估。", "Passive Analytics", "用 Passive Analytics 做第一輪判讀"],
  "instagram-influencer-marketing": ["先看近期內容，再安排 Instagram 合作", "先整理公開內容訊號", "初步比較 Reels、貼文與互動表現時，可先在本機整理已載入內容；專案合作仍會依受眾、內容語境、品牌安全與配合度進一步判斷。", "Passive Analytics", "用 Passive Analytics 整理近期內容"],
  "tiktok-influencer-marketing": ["先看近期影片，再決定測試方向", "把公開內容整理成可比較的起點", "在設定 TikTok 合作組合前，可先整理目前已載入影片的近期表現；專案執行仍會回到內容風格、受眾情境與合作可行性判斷。", "Passive Analytics", "用 Passive Analytics 整理近期影片"],
  "overseas-influencer-marketing": ["先掌握近期內容，再進入跨市場判斷", "先用公開內容做候選研究", "跨市場合作前，可先整理創作者近期內容的公開訊號；市場語境、品牌安全、寄樣與溝通條件仍須以專案方式確認。", "Passive Analytics", "用 Passive Analytics 做候選研究"],
  "youtube-influencer-marketing": ["先用一致樣本比較 YouTube 頻道", "把近期影片平均當成第一層判讀", "在規劃長影音合作前，可先比較近期影片的平均觀看、讚、留言與互動率；後續仍需搭配內容適配、受眾與合作條件確認。", "YouTube 影片平均", "用 YouTube 影片平均比較頻道"]
};

const serviceProductModule = (page, locale, prefix) => {
  if (!locale.isRoot) return "";
  const content = serviceProductModules[page.slug];
  if (!content) return "";
  const [title, cardTitle, body, product, label] = content;
  const productPath = product === "Passive Analytics" ? "tools/instagram-insights-passive/" : "tools/youtube-channel-metrics/";
  return `    <section class="faq"><div class="wrap"><h2>${escapeHtml(title)}</h2><div class="grid"><article class="card"><h3>${escapeHtml(cardTitle)}</h3><p>${escapeHtml(body)}</p><p style="margin-top:18px"><a class="button" href="${prefix}${productPath}" data-track-event="service_to_product_click" data-track-location="service-product-module" data-service-name="${escapeAttr(page.slug)}" data-product-name="${escapeAttr(product)}">${escapeHtml(label)}</a></p></article></div></div></section>`;
};

const tiktokResources = [
  ["https://ads.tiktok.com/resources/help/article/placements-available-locations", "TikTok Ads Manager：各市場可用投放地區（英文）", "TikTok Ads Manager：各市场可用投放地区（英文）", "TikTok Ads Manager: available markets by account region"],
  ["https://ads.tiktok.com/resources/help/article/spark-ads?lang=en", "Spark Ads：貼文使用與創作者授權（英文）", "Spark Ads：帖子使用与达人授权（英文）", "Spark Ads: post use and creator authorization"],
  ["https://ads.tiktok.com/resources/help/article/tiktok-one-policies?lang=en", "TikTok One：創作者合作規範與商業內容揭露（英文）", "TikTok One：达人合作规范与商业内容披露（英文）", "TikTok One: collaboration policies and commercial disclosure"],
  ["https://ads.tiktok.com/resources/help/article/tiktok-ads-policy-ad-format-and-functionality?lang=zh-Hant-TW", "TikTok 廣告政策：廣告格式與登陸頁面（繁中）", "TikTok 广告政策：广告格式与落地页（繁中）", "TikTok Ads Policy: ad formats and landing pages (Traditional Chinese)"]
];

// Use an explicit locale: / may follow a previously saved browser preference.
const homePath = locale => `/${locale.dir || "zh-tw"}/`;
const contactUrl = (locale, slug = "") => {
  const market = slug.startsWith("japan-") ? "jp" : slug.startsWith("korea-") ? "kr" : slug.startsWith("overseas-") ? "global" : "";
  return homePath(locale) + (market ? "?market=" + market : "") + "#contact-form";
};
const renderServicePage = (page, locale) => {
  const ui = serviceUi[locale.key];
  const japanese = locale.key === "ja";
  const url = serviceUrl(page, locale);
  const shareImage = page.slug === tiktokSlug ? "web-assets/og-zhenguocool-project-board.webp" : socialShareImage;
  const prefix = serviceRelativePrefix(locale);
  const contactHref = japanese ? "/en/#contact-form" : contactUrl(locale, page.slug);
  const contactAttrs = (location) => japanese ? 'hreflang="en"' : `data-track-event="service_cta_click" data-track-location="${location}"`;
  const overview = japanese ? tiktokJa.overview : [translations[locale.key].whyThreeTitle, translations[locale.key].whyThreeBody];
  const faqs = serviceFaq(page, locale);
  const decisionGuide = serviceDecisionGuide(page, locale);
  const comparison = japanese ? null : serviceComparison(page, locale);
  const relatedStudies = japanese ? [] : relatedCaseStudies(page);
  const productModule = serviceProductModule(page, locale, prefix);
  const serviceProductArea = productModule
    ? `${relatedStudies.length ? "\n" : "\n\n"}${productModule}${relatedStudies.length ? "\n" : ""}`
    : "\n";
  const secondaryHref = japanese ? "/ja/insights/" : relatedStudies.length ? "#case-studies" : `${homePath(locale)}#cases`;
  const workflow = japanese ? tiktokJa.steps : serviceWorkflowSteps(page, locale);
  const steps = workflow.map(([step, body]) => `<article class="card"><h3>${escapeHtml(step)}</h3><p>${escapeHtml(body)}</p></article>`).join("\n          ");
  const faqCards = faqs.map(([question, answer]) => `<article class="card"><h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p></article>`).join("\n          ");
  const guideCards = decisionGuide.map(([title, body]) => `<article class="card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></article>`).join("\n          ");
  const detailCards = (page.detailCards?.[locale.key] || []).map(([title, body]) => `<article class="card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></article>`).join("\n          ");
  const tiktokResourcesSection = page.slug === tiktokSlug ? `
    <section id="official-tiktok-resources">
      <div class="wrap">
        <div class="card">
          <h2>${{ "zh-Hant": "台灣企劃可查的 TikTok 官方資源", "zh-Hans": "台湾企划可查的 TikTok 官方资源", en: "Official TikTok resources for Taiwan campaigns", ja: tiktokJa.resourceTitle }[locale.key]}</h2>
          <ul>
            ${tiktokResources.map(([url, traditional, simplified, english], index) => `<li><a href="${escapeAttr(url)}">${escapeHtml({ "zh-Hant": traditional, "zh-Hans": simplified, en: english, ja: tiktokJa.resourceLabels[index] }[locale.key])}</a></li>`).join("\n            ")}
          </ul>
        </div>
      </div>
    </section>` : "";
  const caseCards = relatedStudies.map((study) => `<article class="card"><h3>${escapeHtml(study.title[locale.key])}</h3><p>${escapeHtml(study.summary[locale.key])}</p><p style="margin-top:16px"><a class="button" href="${locale.isRoot ? "/" : homePath(locale)}cases/${study.slug}/">${escapeHtml(caseUi[locale.key].readCase)}</a></p></article>`).join("\n          ");
  const header = japanese ? `<header>
    <div class="wrap nav">
      <a class="brand" href="/en/" hreflang="en"><span>${escapeHtml(locale.label)}</span><small>${escapeHtml(ui.home)}</small></a>
      <nav class="nav-links" aria-label="サイト案内">
        <a href="/ja/insights/">実務ガイド</a>
        <a href="/ja/tools/instagram-insights-passive/">データ分析ツール</a>
        <a class="nav-cta" href="${contactHref}" hreflang="en">${escapeHtml(ui.ctaPrimary)}</a>
      </nav>
    </div>
  </header>` : renderSubpageHeader(locale, prefix, { subtitle: ui.brandSmall, ctaHref: contactHref, ctaLabel: ui.ctaPrimary, active: "services" });
  return `<!DOCTYPE html>
<html lang="${locale.htmlLang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${escapeAttr(page.description[locale.key])}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${url}">
  ${serviceAlternates(page).map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${href}">`).join("\n  ")}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escapeAttr(locale.label)}">
  <meta property="og:title" content="${escapeAttr(page.title[locale.key])}">
  <meta property="og:description" content="${escapeAttr(page.description[locale.key])}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${baseUrl}${shareImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttr(page.title[locale.key])}">
  <meta name="twitter:description" content="${escapeAttr(page.description[locale.key])}">
  <title>${escapeHtml(page.title[locale.key])}</title>
  <script src="${prefix}web-assets/analytics-config.js?v=${analyticsAssetVersion}" defer></script>
  <script src="${prefix}web-assets/analytics.js?v=${analyticsAssetVersion}" defer></script>
  <script type="application/ld+json">
${JSON.stringify(buildServiceSchema(page, locale), null, 2)}
  </script>
  <style>${serviceCss}
  </style>
  ${subpageAssets}
</head>
<body>
  ${header}
  <main>
    <section class="hero">
      <div class="wrap">
        <span class="eyebrow">${escapeHtml(ui.eyebrow)}</span>
        <h1>${serviceHeading(escapeHtml(page.title[locale.key]))}</h1>
        <p>${escapeHtml(page.intro[locale.key])}</p>
        <div class="actions">
          <a class="button primary" href="${contactHref}" ${contactAttrs("hero")}>${escapeHtml(ui.ctaPrimary)}</a>
          <a class="button" href="${secondaryHref}">${escapeHtml(ui.ctaSecondary)}</a>
        </div>
      </div>
    </section>
    <section>
      <div class="wrap">
        <h2>${escapeHtml(ui.overviewTitle)}</h2>
        <div class="grid">
          <article class="card"><h3>${escapeHtml(page.name[locale.key])}</h3><p>${escapeHtml(page.description[locale.key])}</p></article>
          <article class="card"><h3>${escapeHtml(overview[0])}</h3><p>${escapeHtml(overview[1])}</p></article>
        </div>
      </div>
    </section>
    <section id="decision-guide">
      <div class="wrap">
        <h2>${escapeHtml(ui.decisionTitle)}</h2>
        <div class="grid">
          ${guideCards}
        </div>
      </div>
    </section>${tiktokResourcesSection}${detailCards ? `
    <section class="service-details">
      <div class="wrap">
        <h2>${escapeHtml(page.detailTitle[locale.key])}</h2>
        <div class="grid">
          ${detailCards}
        </div>
      </div>
    </section>` : ""}
${comparison ? `<section class="service-comparison">
      <div class="wrap">
        <div class="card">
          <h2>${escapeHtml(comparison.title)}</h2>
          <p>${escapeHtml(comparison.body)}</p>
          <p style="margin-top:18px"><a class="button" href="${locale.isRoot ? "/" : homePath(locale)}services/${comparison.page.slug}/">${escapeHtml(comparison.page.name[locale.key])}</a></p>
        </div>
      </div>
    </section>` : ""}
    <section>
      <div class="wrap">
        <h2>${escapeHtml(ui.processTitle)}</h2>
        <div class="grid steps">
          ${steps}
        </div>
      </div>
    </section>
    <section class="faq">
      <div class="wrap">
        <h2>${escapeHtml(ui.faqTitle)}</h2>
        <div class="grid">
          ${faqCards}
        </div>
      </div>
    </section>${serviceProductArea}${relatedStudies.length ? `<section id="case-studies">
      <div class="wrap">
        <h2>${escapeHtml(ui.caseStudiesTitle)}</h2>
        <div class="grid">
          ${caseCards}
        </div>
      </div>
    </section>` : ""}
    <section id="contact" class="cta">
      <div class="wrap">
        <h2>${escapeHtml(ui.ctaTitle)}</h2>
        <p>${escapeHtml(ui.ctaBody)}</p>
        <div class="actions">
          <a class="button primary" href="${contactHref}" ${contactAttrs("final")}>${escapeHtml(ui.ctaPrimary)}</a>
          <a class="button" href="${secondaryHref}">${escapeHtml(ui.ctaSecondary)}</a>
        </div>
      </div>
    </section>
  </main>
  <footer><div class="wrap">${languageNav(locale,localizedServiceLocales(page),target=>serviceUrl(page,target))}<p>© 2026 ${escapeHtml(locale.label)} / ZhenguoCool. All Rights Reserved.</p></div></footer>
</body>
</html>
`;
};

const buildCaseSchema = (study, locale) => {
  const url = caseStudyUrl(study, locale);
  const ui = caseUi[locale.key];
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(locale),
      {
        "@type": "CreativeWork",
        "@id": `${url}#case-study`,
        name: study.title[locale.key],
        description: study.summary[locale.key],
        image: `${baseUrl}${study.image}`,
        url,
        inLanguage: locale.htmlLang,
        creator: { "@id": `${baseUrl}#organization` }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.home, item: locale.url },
          { "@type": "ListItem", position: 2, name: ui.cases, item: `${locale.url}#cases` },
          { "@type": "ListItem", position: 3, name: study.title[locale.key], item: url }
        ]
      }
    ]
  };
};

const renderCasePage = (study, locale) => {
  const ui = caseUi[locale.key];
  const serviceCopy = serviceUi[locale.key];
  const url = caseStudyUrl(study, locale);
  const prefix = locale.isRoot ? "../../" : "../../../";
  const assetPrefix = locale.isRoot ? "../../" : "../../../";
  const sections = study.content[locale.key].map((body, index) => `<article class="card"><h3>${escapeHtml(ui.labels[index])}</h3><p>${escapeHtml(body)}</p></article>`).join("\n          ");
  const serviceLinks = study.relatedServices.map((slug) => servicePages.find((page) => page.slug === slug)).filter(Boolean)
    .map((page) => `<a class="button" href="${locale.isRoot ? "/" : homePath(locale)}services/${page.slug}/">${escapeHtml(page.name[locale.key])}</a>`).join("\n          ")
    + (["camay-curling-iron", "liming-weiquan-cheer"].includes(study.slug)
      ? `\n          <a class="button" href="${seoPageUrl(seoPhaseOnePages.find((page) => page.slug === "taiwan-influencer-marketing"), locale)}" data-track-event="service_cta_click" data-track-location="case-taiwan-service" data-service-name="taiwan-influencer-marketing">${escapeHtml(seoPhaseOnePages.find((page) => page.slug === "taiwan-influencer-marketing").copy[locale.key].h1)}</a>` : "");
  const detail = study.detail?.[locale.key];
  const beverageGuide = seoPhaseOnePages.find((page) => page.slug === "beverage-kol-marketing-guide");
  const caseDetailCss = detail ? `
    .case-detail { background:#fffdf8; }
    .case-summary-band { max-width:900px; border-left:4px solid var(--coral); background:#fff; padding:24px; }
    .case-summary-band h2, .case-detail h2 { margin:10px 0; }
    .case-summary-band p, .case-detail p, .case-detail li { color:var(--muted); }
    .case-split { display:grid; grid-template-columns:repeat(2, 1fr); gap:16px; margin-top:16px; }
    .case-split > article { border:1px solid var(--line); border-radius:8px; background:#fff; padding:22px; }
    .case-split ul { margin:0; padding-left:1.25em; }
    .case-split li + li { margin-top:10px; }
    .case-story { display:grid; grid-template-columns:repeat(3, 1fr); gap:16px; }
    .case-story span, .case-timeline span { color:var(--coral); font-family:Georgia,"Times New Roman",serif; font-size:26px; }
    .case-timeline { display:grid; grid-template-columns:repeat(4, 1fr); gap:14px; }
    .case-timeline article { border-top:3px solid var(--teal); padding:18px 0; }
    .case-timeline h3 { margin:8px 0; font-size:19px; }
    .case-checklist .button { margin-top:12px; }
    @media (max-width:760px) { .case-split, .case-story, .case-timeline { grid-template-columns:1fr; } .case-timeline article { display:grid; grid-template-columns:52px 1fr; gap:10px; } .case-timeline h3 { margin-top:2px; } }` : "";
  const caseContent = detail ? `<section class="case-detail">
      <div class="wrap">
        <div class="case-summary-band"><span class="eyebrow">${escapeHtml(detail.summaryTitle)}</span><h2>${escapeHtml(detail.keyLabel)}</h2><p>${escapeHtml(detail.keyDecision)}</p></div>
        <div class="case-split"><article><h2>${escapeHtml(detail.backgroundTitle)}</h2><p>${escapeHtml(detail.background)}</p></article><article><h2>${escapeHtml(ui.labels[1])}</h2><p>${escapeHtml(detail.objective)}</p></article></div>
        <div class="case-split"><article><h2>${escapeHtml(detail.challengeTitle)}</h2><p>${escapeHtml(detail.challenge)}</p></article><article><h2>${escapeHtml(detail.selectionTitle)}</h2><ul>${detail.selection.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></article></div>
        <h2>${escapeHtml(detail.storyTitle)}</h2><div class="case-story">${detail.story.map(([number, title, body]) => `<article class="card"><span>${escapeHtml(number)}</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></article>`).join("")}</div>
        <h2>${escapeHtml(detail.timelineTitle)}</h2><div class="case-timeline">${detail.timeline.map(([title, body], index) => `<article><span>${String(index + 1).padStart(2, "0")}</span><div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></div></article>`).join("")}</div>
        <div class="case-split"><article><h2>${escapeHtml(detail.deliveryTitle)}</h2><p>${escapeHtml(detail.delivery)}</p></article><article class="case-checklist"><h2>${escapeHtml(detail.guideLabel)}</h2><p>${escapeHtml(detail.disclosure)}</p><a class="button" href="${seoPageUrl(beverageGuide, locale)}" data-track-event="article_cta_click" data-track-location="case-beverage-guide">${escapeHtml(detail.guideCta)}</a></article></div>
      </div>
    </section>` : `<section>
      <div class="wrap">
        <div class="grid">
          ${sections}
        </div>
      </div>
    </section>`;
  return `<!DOCTYPE html>
<html lang="${locale.htmlLang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${escapeAttr(study.summary[locale.key])}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${url}">
  ${caseStudyAlternates(study)}
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="${escapeAttr(locale.label)}">
  <meta property="og:title" content="${escapeAttr(study.title[locale.key])}">
  <meta property="og:description" content="${escapeAttr(study.summary[locale.key])}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${baseUrl}${socialShareImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttr(study.title[locale.key])}">
  <meta name="twitter:description" content="${escapeAttr(study.summary[locale.key])}">
  <title>${escapeHtml(study.title[locale.key])} | ${escapeHtml(locale.label)}</title>
  <script src="${prefix}web-assets/analytics-config.js?v=${analyticsAssetVersion}" defer></script>
  <script src="${prefix}web-assets/analytics.js?v=${analyticsAssetVersion}" defer></script>
  <script type="application/ld+json">
${JSON.stringify(buildCaseSchema(study, locale), null, 2)}
  </script>
  <style>${serviceCss}
    .case-image { width:100%; max-width:760px; margin-top:32px; border:1px solid var(--night-edge); border-radius:8px; background:var(--night-raised); }
    .case-summary { max-width:780px; color:var(--night-muted); font-size:clamp(16px, 1.55vw, 20px); }${caseDetailCss}${decisionCss}
  </style>
  ${subpageAssets}
</head>
<body>
  ${renderSubpageHeader(locale, prefix, { subtitle: serviceCopy.brandSmall, ctaHref: contactUrl(locale), ctaLabel: ui.cta, active: "cases" })}
  <main>
    <section class="hero">
      <div class="wrap">
        ${caseHero(study, locale, `${assetPrefix}${study.image}`)}
      </div>
    </section>
    ${caseDecisions(study, locale)}
    ${caseContent}
    ${caseHandover(study, locale)}
    <section>
      <div class="wrap">
        <h2>${escapeHtml(ui.relatedServices)}</h2>
        <div class="actions">
          ${serviceLinks}
        </div>
      </div>
    </section>
    <section class="cta">
      <div class="wrap">
        <h2>${escapeHtml(ui.ctaTitle)}</h2>
        <p>${escapeHtml(ui.ctaBody)}</p>
        <div class="actions"><a class="button primary" href="${contactUrl(locale)}" data-track-event="case_study_click" data-track-location="case-cta">${escapeHtml(ui.cta)}</a></div>
      </div>
    </section>
  </main>
  <footer><div class="wrap">${languageNav(locale,locales,target=>caseStudyUrl(study,target))}<p>© 2026 ${escapeHtml(locale.label)} / ZhenguoCool. All Rights Reserved.</p></div></footer>
</body>
</html>
`;
};

const seoPageUi = {
  "zh-Hant": { answer: "先說結論", evidence: "可驗證的執行觀察", related: "延伸閱讀", faq: "常見問題", updated: "最後更新", home: "首頁", services: "服務", insights: "指南", navigation: "網站語言" },
  "zh-Hans": { answer: "先说结论", evidence: "可验证的执行观察", related: "延伸阅读", faq: "常见问题", updated: "最后更新", home: "首页", services: "服务", insights: "指南", navigation: "网站语言" },
  en: { answer: "Direct answer", evidence: "Verified delivery observations", related: "Related reading", faq: "Frequently asked questions", updated: "Last updated", home: "Home", services: "Services", insights: "Guides", navigation: "Site language" }
};

const coreModuleUi = {
  "zh-Hant": { comparison: "合作模式比較", timeline: "執行時間軸", decision: "合作判斷細節", columns: ["做法", "適合情況", "容易忽略"] },
  "zh-Hans": { comparison: "合作模式比较", timeline: "执行时间轴", decision: "合作判断细节", columns: ["做法", "适合情况", "容易忽略"] },
  en: { comparison: "Collaboration comparison", timeline: "Execution timeline", decision: "Decision details", columns: ["Approach", "When it fits", "What is often missed"] }
};

const renderCoreServiceModules = (page, locale) => {
  const profile = coreServiceProfiles[page.slug]?.[locale.key];
  if (!profile) return "";
  const ui = coreModuleUi[locale.key];
  const rows = profile.compare.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("");
  const timeline = profile.timeline.map(([phase, detail], index) => `<article class="timeline-item"><span>${String(index + 1).padStart(2, "0")}</span><div><h3>${escapeHtml(phase)}</h3><p>${escapeHtml(detail)}</p></div></article>`).join("");
  const cards = profile.cards.map(([title, body]) => `<article class="card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></article>`).join("\n          ");
  return `<section class="core-module comparison-module"><div class="wrap"><h2>${escapeHtml(ui.comparison)}</h2><div class="table-wrap"><table><thead><tr>${ui.columns.map((column) => `<th>${escapeHtml(column)}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div></div></section>
    <section class="core-module"><div class="wrap"><h2>${escapeHtml(ui.timeline)}</h2><div class="timeline">${timeline}</div></div></section>
    <section class="core-module faq"><div class="wrap"><h2>${escapeHtml(ui.decision)}</h2><div class="grid">${cards}</div></div></section>`;
};

const workflowProfileByService = {
  "kol-marketing": "influencer-marketing-agency",
  "overseas-influencer-marketing": "overseas-influencer-marketing-guide",
  "japan-influencer-marketing": "japan-influencer-marketing-guide",
  "tiktok-koc-marketing": "tiktok-koc-marketing-guide"
};

const serviceWorkflowSteps = (page, locale) => {
  const profile = coreServiceProfiles[workflowProfileByService[page.slug]]?.[locale.key];
  if (profile) return profile.timeline;
  const name = page.name[locale.key];
  if (locale.key === "en") return [
    ["Campaign brief", `Confirm the market, audience, product constraints, and decision needed from ${name}.`],
    ["Creator screen", `Compare audience context, recent content, and delivery reliability for ${name}.`],
    ["Terms and materials", "Lock the format, timing, product delivery, review point, and rights before production."],
    ["Publishing", "Check the agreed claims, disclosure, final asset, and live link before close-out."],
    ["Review", "Record the delivered links, rights status, and next decision instead of treating posting as the finish line."]
  ];
  const simplified = locale.key === "zh-Hans";
  return [
    [simplified ? "需求与市场" : "需求與市場", `${simplified ? "确认" : "確認"}${name}${simplified ? "的市场、受众、产品限制与需决定的目标。" : "的市場、受眾、產品限制與需要決定的目標。"}`],
    [simplified ? "创作者筛选" : "創作者篩選", simplified ? "比较受众特点、近期内容与执行配合度，避免只看粉丝数。" : "比較受眾特性、近期內容與執行配合度，避免只看粉絲數。"],
    [simplified ? "条款与素材" : "條件與素材", `${simplified ? "在制作前锁定" : "在製作前鎖定"}${simplified ? "形式、排期、寄样、审核点与使用权。" : "形式、時程、寄樣、審稿點與使用權。"}`],
    [simplified ? "发布确认" : "發布確認", `${simplified ? "核对" : "核對"}${simplified ? "约定说法、标示、成品与上线链接。" : "約定說法、標示、成品與上線連結。"}`],
    [simplified ? "结案判断" : "結案判斷", `${simplified ? "整理" : "整理"}${simplified ? "上刊、权利状态和下一轮要调整的方向。" : "上刊、權利狀態與下一輪要調整的方向。"}`]
  ];
};

const seoPageSchema = (page, locale) => {
  const copy = page.copy[locale.key];
  const ui = seoPageUi[locale.key];
  const url = seoPageUrl(page, locale);
  const directory = page.kind === "article" ? "insights" : "services";
  const primary = page.kind === "article"
    ? { "@type": "BlogPosting", "@id": `${url}#article`, headline: copy.h1, description: copy.description, mainEntityOfPage: url, datePublished: page.published || "2026-07-23", dateModified: page.modified || page.published || "2026-07-23", author: { "@id": `${baseUrl}#organization` }, publisher: { "@id": `${baseUrl}#organization` }, inLanguage: seoLanguage(locale).html }
    : { "@type": "Service", "@id": `${url}#service`, name: copy.h1, description: copy.description, provider: { "@id": `${baseUrl}#organization` }, serviceType: copy.h1, areaServed: ["Taiwan", "Japan", "United States", "South Korea", "Southeast Asia"], url, inLanguage: seoLanguage(locale).html };
  if (page.slug === "taiwan-influencer-marketing") primary.areaServed = ["Taiwan"];
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(locale),
      primary,
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: copy.faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.home, item: locale.isRoot ? baseUrl : locale.url },
          { "@type": "ListItem", position: 2, name: page.kind === "article" ? ui.insights : ui.services, item: page.slug === "taiwan-influencer-marketing" ? `${locale.url}#services` : `${locale.isRoot ? baseUrl : locale.url}${directory}/` },
          { "@type": "ListItem", position: 3, name: copy.h1, item: url }
        ]
      }
    ]
  };
};

const seoLanguageLinks = (page, locale) => seoLocales.map((target) => {
  const current = target.key === locale.key ? ' aria-current="page"' : "";
  return `<a href="${seoPageUrl(page, target)}" data-lang-link="${target.key}"${current}>${escapeHtml(target.key === "zh-Hant" ? "繁中" : target.key === "zh-Hans" ? "简中" : "EN")}</a>`;
}).join(" ");

const annual = ["annual-marketing-budget", "從全年預算拆出單一檔期"];
const launch = ["new-product-launch-plan", "新品上市前四週準備清單"];
const abroad = [["overseas-market-selection", "出海第一站怎麼選"], ["overseas-market-entry-costs", "試算海外市場進入成本"]];
const contextualGuides = {
  "taiwan-influencer-marketing-costs-2026": [annual],
  "how-to-choose-influencer-marketing-agency": [annual],
  "japan-influencer-marketing-guide-article": abroad,
  "beverage-kol-marketing-guide": [launch],
  "taiwan-influencer-campaign-brief-checklist": [launch],
  "taiwan-kol-koc-selection-guide": [["ad-creative-fatigue", "廣告素材疲乏，如何判斷要不要換人拍"]],
  "china-brands-taiwan-influencer-marketing": [["ecommerce-revenue-growth", "從流量拆解電商營收"]],
  "taiwan-influencer-marketing": [launch],
  "influencer-marketing-agency": [annual],
  "influencer-marketing-costs": [annual],
  "overseas-influencer-marketing-guide": abroad,
  "japan-influencer-marketing-guide": abroad
};
const renderSeoPage = (page, locale) => {
  const copy = page.copy[locale.key];
  const ui = seoPageUi[locale.key];
  const serviceCopy = serviceUi[locale.key];
  const language = seoLanguage(locale);
  const url = seoPageUrl(page, locale);
  const prefix = seoRelativePrefix(locale);
  const isTaiwan = page.slug === "taiwan-influencer-marketing";
  const isPricingGuide = page.slug === "taiwan-influencer-marketing-costs-2026";
  const contactHref = isTaiwan ? `${locale.isRoot ? `${baseUrl}zh-tw/` : locale.url}#lead-form` : contactUrl(locale, page.slug);
  const evidenceCard = (key) => {
    const entry = seoEvidence[key];
    if (!entry) return "";
    const item = entry[locale.key];
    return `<article class="card evidence-card"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p><p class="evidence-meta">${escapeHtml(item.evidence)}</p></article>`;
  };
  const evidenceCards = page.evidence.filter(key => !isPricingGuide || key !== "price-reference").map(evidenceCard).join("\n          ");
  const sectionCards = copy.sections.map(([title, points]) => `<article class="card"><h2>${escapeHtml(title)}</h2><ul>${points.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul></article>`).join("\n          ");
  const faqCards = copy.faqs.map(([question, answer]) => `<article class="card"><h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p></article>`).join("\n          ");
  const relatedLinks = page.related.map((slug) => seoPhaseOnePages.find((candidate) => candidate.slug === slug)).filter(Boolean).map((related) => {
    const trackedService = locale.isRoot && page.slug === "taiwan-influencer-marketing-costs-2026" && related.slug === "influencer-marketing-costs";
    const attributes = related.slug === "taiwan-influencer-marketing"
      ? ` data-track-event="${page.kind === "article" ? "article_cta_click" : "service_cta_click"}" data-track-location="related-taiwan-service" data-service-name="taiwan-influencer-marketing"`
      : trackedService ? ' data-track-event="article_cta_click" data-track-location="article-related-service" data-service-name="influencer-marketing-costs"' : "";
    const productLink = trackedService ? '\n          <a class="button" href="https://zhenguocool.com/tools/instagram-insights-passive/" data-track-event="article_cta_click" data-track-location="article-related-product" data-product-name="Passive Analytics">先用 Passive Analytics 整理近期內容表現</a>' : "";
    return `<a class="button" href="${seoPageUrl(related, locale)}"${attributes}>${escapeHtml(related.copy[locale.key].h1)}</a>${productLink}`;
  }).join("\n          ");
  const relatedServiceLinks = (page.relatedServices || []).map((slug) => servicePages.find((candidate) => candidate.slug === slug)).filter(Boolean)
    .map((service) => `<a class="button" href="${serviceUrl(service, locale)}" data-track-event="article_cta_click" data-track-location="beverage-guide-service" data-service-name="${escapeAttr(service.slug)}">${escapeHtml(service.name[locale.key])}</a>`).join("\n          ");
  const relatedCaseLinks = (page.relatedCases || []).map((slug) => caseStudies.find((candidate) => candidate.slug === slug)).filter(Boolean)
    .map((study) => isTaiwan
      ? `<article class="card"><img src="${baseUrl}${study.image}" alt="${escapeAttr(study.title[locale.key])}" loading="lazy" style="width:100%;height:240px;object-fit:contain"><h3>${escapeHtml(study.title[locale.key])}</h3><p>${escapeHtml(study.summary[locale.key])}</p><a class="button" href="${caseStudyUrl(study, locale)}" data-track-event="case_study_click" data-track-location="taiwan-service-case">${escapeHtml(caseUi[locale.key].readCase)}</a></article>`
      : `<a class="button" href="${caseStudyUrl(study, locale)}" data-track-event="case_study_click" data-track-location="beverage-guide-case">${escapeHtml(study.title[locale.key])}</a>`).join("\n          ");
  const blogIndexLabel = locale.key === "en" ? "All articles｜ZhenguoCool Journal" : locale.key === "zh-Hans" ? "全部文章｜榛果笔记" : "全部文章｜榛菓筆記";
  const blogIndexLink = page.kind === "article" ? `<a class="button" href="/${locale.isRoot ? "" : locale.dir + "/"}insights/" data-track-event="article_index_click" data-track-location="guide-blog-index">${blogIndexLabel}</a>` : "";
  const growthLinks = locale.key === "zh-Hant" ? (contextualGuides[page.slug] || [])
    .map(([slug,label]) => `<a class="button" href="/insights/${slug}/" data-track-event="article_index_click" data-track-location="decision-next">${label} ↗</a>`).join('') : "";
  const allRelatedLinks = [growthLinks, relatedLinks, relatedServiceLinks, isTaiwan ? "" : relatedCaseLinks, blogIndexLink].filter(Boolean).join("\n          ");
  const taiwanCases = isTaiwan ? `<section class="taiwan-case-proof"><div class="wrap"><h2>${escapeHtml(serviceCopy.caseStudiesTitle)}</h2><div class="grid">${relatedCaseLinks}</div></div></section>` : "";
  const supportModules = isTaiwan ? taiwanDecisionModules(locale) : isPricingGuide ? pricingDecisionModules(locale) : "";
  const notesLabel = isTaiwan
    ? (locale.key === "en" ? "Execution details and scope boundaries" : locale.key === "zh-Hans" ? "查看执行细节与合作边界" : "查看執行細節與合作邊界")
    : (locale.key === "en" ? "More on formats and quote comparisons" : locale.key === "zh-Hans" ? "进一步了解内容形式与报价口径" : "進一步了解內容格式與報價口徑");
  const sectionArea = isTaiwan || isPricingGuide
    ? `<section class="service-notes"><div class="wrap"><details><summary>${notesLabel}</summary><div class="grid">${sectionCards}</div></details></div></section>`
    : `<section>\n      <div class="wrap"><div class="grid">${sectionCards}</div></div>\n    </section>`;
  const historicalSection = isPricingGuide ? historicalPricing(locale, evidenceCard("price-reference")) : "";
  const coreModules = page.kind === "service" ? renderCoreServiceModules(page, locale) : "";
  const update = page.kind === "article" ? `<p class="updated">${escapeHtml(ui.updated)}: ${escapeHtml(page.modified || "2026-07-23")}</p>` : "";
  const updatedLine = update ? `\n        ${update}` : "";
  const evidenceSection = evidenceCards ? `\n    <section class="faq"><div class="wrap"><h2>${escapeHtml(ui.evidence)}</h2><div class="grid">${evidenceCards}</div></div></section>` : "";
  const eventName = page.kind === "article" ? "article_cta_click" : "service_cta_click";
  return `<!DOCTYPE html>
<html lang="${language.html}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${escapeAttr(copy.description)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${url}">
  ${seoPageAlternates(page)}
  <meta property="og:type" content="${page.kind === "article" ? "article" : "website"}">
  <meta property="og:locale" content="${language.og}">
  <meta property="og:site_name" content="${escapeAttr(locale.label)}">
  <meta property="og:title" content="${escapeAttr(copy.title)}">
  <meta property="og:description" content="${escapeAttr(copy.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${baseUrl}${socialShareImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttr(copy.title)}">
  <meta name="twitter:description" content="${escapeAttr(copy.description)}">
  <title>${escapeHtml(copy.title)}</title>
  <script src="${prefix}web-assets/analytics-config.js?v=${analyticsAssetVersion}" defer></script>
  <script src="${prefix}web-assets/analytics.js?v=${analyticsAssetVersion}" defer></script>${isPricingGuide ? '\n  <script src="/web-assets/decision-support.js?v=20260906-1" defer></script>' : ""}
  <script type="application/ld+json">
${JSON.stringify(seoPageSchema(page, locale), null, 2)}
  </script>
  <style>${sectionNavCss}
    .hero h1 { max-width:980px; font-size:clamp(34px, 4.4vw, 58px); line-height:1.14; }
    .answer { max-width:860px; border-left:3px solid var(--gold); border-radius:0 8px 8px 0; padding:18px 22px; background:var(--night-raised); font-size:clamp(16px, 1.5vw, 19px); color:var(--chalk); line-height:1.78; }
    .answer strong { color:var(--gold); }
    .card h2 { font-size:23px; line-height:1.35; }
    .card ul { margin:0; padding-left:1.25em; color:var(--muted); }
    .card li + li { margin-top:10px; }
    .updated { margin-top:18px; color:var(--night-muted); font-size:13px; }
    .core-module { padding:64px 0; }
    .table-wrap { overflow-x:auto; background:var(--surface); border:1px solid var(--line); border-radius:10px; }
    table { width:100%; min-width:640px; border-collapse:collapse; text-align:left; }
    th, td { padding:16px 18px; vertical-align:top; border-bottom:1px solid var(--line); }
    th { background:var(--night); color:var(--chalk); font-size:14px; }
    td { color:var(--muted); }
    .timeline { display:grid; grid-template-columns:repeat(4, 1fr); gap:16px; }
    .timeline-item { min-height:150px; border-top:2px solid var(--teal); padding:18px 0; }
    .timeline-item span { color:var(--teal); font-family:Georgia,"Times New Roman",serif; font-size:28px; }
    .timeline-item h3 { margin:8px 0; font-size:19px; }
    .timeline-item p { margin:0; color:var(--muted); }
    .evidence-meta { margin-top:14px !important; padding-top:12px; border-top:1px solid var(--line); color:var(--muted) !important; font-size:13px; line-height:1.55; }
    @media (max-width:760px) { .core-module { padding:48px 0; } .timeline { grid-template-columns:1fr; } .timeline-item { min-height:0; display:grid; grid-template-columns:52px 1fr; gap:10px; } .timeline-item h3 { margin-top:2px; } }${isTaiwan || isPricingGuide ? decisionCss : ""}
  </style>
  ${subpageAssets}
</head>
<body>
  ${renderSubpageHeader(locale, prefix, { subtitle: serviceCopy.brandSmall, ctaHref: contactHref, ctaLabel: copy.cta, ctaAttrs: ` data-track-event="${eventName}" data-track-location="nav"`, active: page.kind === "article" ? "guides" : "services", current: "location" })}
  <main>
    <section class="hero">
      <div class="wrap">
        <span class="eyebrow">${page.kind === "article" ? {"zh-Hant":"行銷決策指南","zh-Hans":"营销决策指南",en:"Decision guide"}[locale.key] : {"zh-Hant":"行銷專案服務","zh-Hans":"营销项目服务",en:"Campaign service"}[locale.key]}</span>
        <h1>${escapeHtml(copy.h1)}</h1>
        <div class="answer"><strong>${escapeHtml(ui.answer)}${locale.key === "en" ? ":" : "："}</strong>${escapeHtml(copy.answer)}</div>${updatedLine}
        <div class="actions"><a class="button primary" href="${contactHref}" data-track-event="${eventName}" data-track-location="hero">${escapeHtml(copy.cta)}</a></div>
      </div>
    </section>
    ${taiwanCases}${supportModules}${sectionArea}${coreModules}${evidenceSection}${historicalSection}
    <section>
      <div class="wrap"><h2>${escapeHtml(ui.faq)}</h2><div class="grid">${faqCards}</div></div>
    </section>
    <section>
      <div class="wrap"><h2>${escapeHtml(ui.related)}</h2><div class="actions">${allRelatedLinks}</div></div>
    </section>
    <section class="cta">
      <div class="wrap">
        <h2>${escapeHtml(serviceCopy.ctaTitle)}</h2>
        <p>${escapeHtml(serviceCopy.ctaBody)}</p>
        <div class="actions"><a class="button primary" href="${contactHref}" data-track-event="${eventName}" data-track-location="final">${escapeHtml(copy.cta)}</a></div>
      </div>
    </section>
  </main>
  <footer><div class="wrap"><nav class="language-links" aria-label="${escapeAttr(ui.navigation)}">${seoLanguageLinks(page, locale)}</nav><p>© 2026 ${escapeHtml(locale.label)} / ZhenguoCool. All Rights Reserved.</p></div></footer>
</body>
</html>
`;
};

const careerCopy = {
  "zh-Hant": {
    title: "加入榛菓 Cool｜創作者行銷人才庫",
    description: "加入榛菓 Cool 人才庫。若你關心創作者合作、內容判讀、專案執行或 SEO 營運，留下背景與作品集；有合適合作機會時我們會主動聯繫。",
    eyebrow: "加入榛菓行銷",
    h1: "加入榛菓 Cool 人才庫",
    intro: "我們把創作者合作當成需要判斷、協作與交付的專案。這不是一份公開職缺清單；若你的經驗與未來專案相符，我們會主動聯繫進一步交流。",
    heroCta: "留下人才資料",
    profileTitle: "我們重視的工作方式",
    profileCards: [["把合作拆成可執行的節點", "能把市場、創作者、內容、時程與交付整理成讓團隊能接手的下一步。"], ["尊重內容，也說清楚邊界", "理解創作者需要保有個人表達，同時能把品牌限制、授權與審稿條件說清楚。"], ["用資料輔助，而不是取代判斷", "願意從公開內容、合作紀錄與回覆節奏找訊號，再做有脈絡的推薦。"], ["願意把事情做完", "能持續跟進邀約、寄樣、初稿、上刊與結案，而不是只停在建立名單。"]],
    directionTitle: "可先交流的職能方向",
    directions: [["創作者行銷專案", "協助策略拆解、人選提案、合作洽談、brief、時程、審稿與結案整理。"], ["創作者合作與商業發展", "協助整理創作者定位、合作機會與品牌溝通；以雙方條件清楚為前提。"], ["內容與 SEO 專案營運", "協助把內容主題、案例、服務頁與專案知識整理成可讀、可維護的網站資產。"]],
    processTitle: "留下資料後，會怎麼進行",
    process: [["提交人才資料", "告訴我們你想投入的方向、經驗、作品集與簡短自介。"], ["人工閱讀與初步比對", "我們會依當下與未來專案需求，確認經驗、合作方式與可投入範圍是否相符。"], ["有合適機會再聯繫", "若出現適合的合作或職務交流機會，會以 Email 聯繫；未必每一份資料都會立即回覆。"]],
    formTitle: "留下人才資料",
    formIntro: "基本資料會安全保存，供人才合作聯繫使用。履歷附件不會由本表單上傳，請另以 Email 附件寄至 hr@zhenguocool.com。",
    name: "姓名", email: "Email", direction: "想投入的方向", directionOptions: ["創作者行銷專案", "創作者合作與商業發展", "內容與 SEO 專案營運", "其他相關方向"],
    experience: "年資或相關背景", portfolio: "作品集或 LinkedIn（選填）", introLabel: "簡短自介", resume: "履歷檔案（請改以 Email 附件寄送）", consent: "我同意榛菓為回覆人才交流需求使用上述基本資料。", privacy: "現有隱私權政策", submit: "送出基本資料", emailCta: "以 Email 寄送履歷附件", select: "請選擇", fileNote: "可先選檔檢查格式與大小；本檔案不會經由此表單上傳。", fileError: "履歷檔請使用 PDF、DOC 或 DOCX，且不超過 10 MB。", success: "基本資料已送出。請以 Email 另附履歷檔，讓我們能完整閱讀你的背景。", error: "送出失敗，請稍後再試，或直接以 Email 聯繫。",
    faqTitle: "常見問題",
    faqs: [["目前有公開職缺嗎？", "本頁是人才庫，不代表每個方向都有正在招募的正式職缺。我們會在出現相符的合作或交流機會時聯繫。"], ["履歷要怎麼提供？", "請先送出基本資料，再將履歷以附件寄至 hr@zhenguocool.com。為避免未確認的第三方附件處理，本表單不會上傳或保存檔案。"], ["一定需要網紅行銷經驗嗎？", "不一定。只要你能說明與創作者合作、內容、專案協作、商業溝通或 SEO 營運相關的可轉移經驗，就適合留下資料。"]],
    relatedTitle: "先了解榛菓正在做的事",
    serviceCta: "查看 KOL 行銷專案", caseCta: "查看飲料品牌案例", contactCta: "品牌合作洽詢"
  },
  "zh-Hans": {
    title: "加入榛菓 Cool｜创作者营销人才库",
    description: "加入榛菓 Cool 人才库。若你关注创作者合作、内容判断、项目执行或 SEO 运营，留下背景与作品集；有合适机会时我们会联系你。",
    eyebrow: "加入榛果营销",
    h1: "加入榛菓 Cool 人才库",
    intro: "我们将创作者合作视为需要判断、协作与交付的项目。这不是公开职位清单；若你的经验与未来项目相符，我们会主动联系进一步交流。",
    heroCta: "留下人才资料",
    profileTitle: "我们重视的工作方式",
    profileCards: [["把合作拆成可执行节点", "能将市场、创作者、内容、排期与交付整理成团队可接手的下一步。"], ["尊重内容，也说清边界", "理解创作者需要保有个人表达，同时能明确品牌限制、授权与审核条件。"], ["用数据辅助，而不是替代判断", "愿意从公开内容、合作记录与回复节奏寻找信号，再做有语境的推荐。"], ["愿意把事情做完", "能持续跟进邀约、寄样、初稿、发布与结案，而不是只停在建立名单。"]],
    directionTitle: "可先交流的职能方向",
    directions: [["创作者营销项目", "协助策略拆解、候选提案、合作洽谈、brief、排期、审核与结案整理。"], ["创作者合作与商业发展", "协助整理创作者定位、合作机会与品牌沟通；以双方条件清晰为前提。"], ["内容与 SEO 项目运营", "协助将内容主题、案例、服务页与项目知识整理成可读、可维护的网站资产。"]],
    processTitle: "留下资料后，会怎么进行",
    process: [["提交人才资料", "告诉我们你想投入的方向、经验、作品集与简短自介。"], ["人工阅读与初步匹配", "我们会依据当下与未来项目需求，确认经验、合作方式与可投入范围是否相符。"], ["有合适机会再联系", "若出现适合的合作或职位交流机会，会以 Email 联系；未必每份资料都会立即回复。"]],
    formTitle: "留下人才资料",
    formIntro: "基本资料会安全保存，供人才合作联系使用。履历附件不会由本表单上传，请另以 Email 附件发送至 hr@zhenguocool.com。",
    name: "姓名", email: "Email", direction: "想投入的方向", directionOptions: ["创作者营销项目", "创作者合作与商业发展", "内容与 SEO 项目运营", "其他相关方向"],
    experience: "年资或相关背景", portfolio: "作品集或 LinkedIn（选填）", introLabel: "简短自介", resume: "履历文件（请改以 Email 附件发送）", consent: "我同意榛菓为回复人才交流需求使用上述基本资料。", privacy: "现有隐私权政策", submit: "提交基本资料", emailCta: "以 Email 发送履历附件", select: "请选择", fileNote: "可先选文件检查格式和大小；本文件不会通过此表单上传。", fileError: "履历文件请使用 PDF、DOC 或 DOCX，且不超过 10 MB。", success: "基本资料已提交。请以 Email 另附履历文件，让我们能完整阅读你的背景。", error: "提交失败，请稍后重试，或直接通过 Email 联系。",
    faqTitle: "常见问题",
    faqs: [["目前有公开职位吗？", "本页是人才库，不代表每个方向都有正在招聘的正式职位。我们会在出现相符的合作或交流机会时联系。"], ["履历要怎么提供？", "请先提交基本资料，再将履历以附件发送至 hr@zhenguocool.com。为避免未经确认的第三方附件处理，本表单不会上传或保存文件。"], ["一定需要网红营销经验吗？", "不一定。只要你能说明与创作者合作、内容、项目协作、商业沟通或 SEO 运营相关的可转移经验，就适合留下资料。"]],
    relatedTitle: "先了解榛菓正在做的事",
    serviceCta: "查看 KOL 营销项目", caseCta: "查看饮料品牌案例", contactCta: "品牌合作咨询"
  },
  en: {
    title: "Join ZhenguoCool | Creator Marketing Talent Pool",
    description: "Join ZhenguoCool's creator marketing talent pool. Share your background and portfolio if you work in creator partnerships, content, project delivery, or SEO operations; we will contact you when a suitable opportunity arises.",
    eyebrow: "JOIN ZHENGUOCOOL",
    h1: "Join the ZhenguoCool talent pool",
    intro: "We treat creator partnerships as projects that need judgment, collaboration, and delivery. This is not a list of open roles; we will reach out when your experience matches a future opportunity.",
    heroCta: "Share your profile",
    profileTitle: "How we like to work",
    profileCards: [["Turn collaboration into clear steps", "You can organize market, creator, content, timing, and delivery details into a next step a team can own."], ["Respect content and state the boundaries", "You make room for a creator's voice while clearly communicating brand constraints, rights, and review terms."], ["Use data to support judgment", "You can read signals in public content, delivery records, and response rhythm before making a contextual recommendation."], ["Follow work through", "You can follow outreach, seeding, first drafts, publishing, and close-out rather than stopping at a list."]],
    directionTitle: "Areas we can start a conversation about",
    directions: [["Creator marketing projects", "Strategy breakdown, shortlist proposals, outreach, briefs, scheduling, review, and close-out organization."], ["Creator partnerships and business development", "Creator positioning, partnership opportunities, and brand communication with clear expectations for both sides."], ["Content and SEO project operations", "Organizing content themes, cases, service pages, and project knowledge into readable, maintainable web assets."]],
    processTitle: "What happens after you share your profile",
    process: [["Share your profile", "Tell us the direction you want to explore, your background, portfolio, and a short introduction."], ["Human review and first fit check", "We compare experience, working style, and availability with current and future project needs."], ["We contact you when there is a fit", "We will reach out by email when a relevant collaboration or role conversation arises; not every profile receives an immediate response."]],
    formTitle: "Share your profile",
    formIntro: "Basic details are stored securely for recruiting follow-up. Resume files are not uploaded through this form; please email them separately to hr@zhenguocool.com.",
    name: "Name", email: "Email", direction: "Area of interest", directionOptions: ["Creator marketing projects", "Creator partnerships and business development", "Content and SEO project operations", "Another related area"],
    experience: "Experience or relevant background", portfolio: "Portfolio or LinkedIn (optional)", introLabel: "Short introduction", resume: "Resume file (send separately by email attachment)", consent: "I agree that ZhenguoCool may use these basic details to respond to my talent-pool inquiry.", privacy: "Current privacy policy", submit: "Send basic details", emailCta: "Email your resume attachment", select: "Select one", fileNote: "You may choose a file to check its type and size; this file is not uploaded through the form.", fileError: "Please use a PDF, DOC, or DOCX resume no larger than 10 MB.", success: "Your basic details were sent. Please email your resume as an attachment so we can review your background fully.", error: "We could not send your details. Please try again later or contact us by email.",
    faqTitle: "Frequently asked questions",
    faqs: [["Are there open positions right now?", "This is a talent pool, not a promise that every area has an active opening. We contact people when a relevant collaboration or role conversation arises."], ["How should I send my resume?", "Submit your basic details first, then email your resume as an attachment to hr@zhenguocool.com. The form does not upload or retain files while third-party attachment handling is unconfirmed."], ["Do I need influencer-marketing experience?", "Not necessarily. Relevant transferable experience in creator partnerships, content, project coordination, commercial communication, or SEO operations is useful to share."]],
    relatedTitle: "Learn what ZhenguoCool works on",
    serviceCta: "Explore KOL marketing projects", caseCta: "View a beverage-brand case", contactCta: "Brand partnership inquiry"
  }
};

const buildCareerSchema = (locale) => {
  const copy = careerCopy[locale.key];
  const url = careerUrl(locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(locale),
      { "@type": "WebPage", "@id": `${url}#webpage`, name: copy.h1, description: copy.description, url, inLanguage: locale.htmlLang, publisher: { "@id": `${baseUrl}#organization` } },
      { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: copy.faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
      { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: locale.key === "en" ? "Home" : "首頁", item: locale.isRoot ? baseUrl : locale.url }, { "@type": "ListItem", position: 2, name: copy.h1, item: url }] }
    ]
  };
};

const renderCareersPage = (locale) => {
  const copy = careerCopy[locale.key];
  const url = careerUrl(locale);
  const prefix = locale.isRoot ? "../" : "../../";
  const cards = copy.profileCards.map(([title, body]) => `<article class="card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></article>`).join("\n          ");
  const directions = copy.directions.map(([title, body]) => `<article class="card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></article>`).join("\n          ");
  const steps = copy.process.map(([title, body]) => `<article class="card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></article>`).join("\n          ");
  const faqs = copy.faqs.map(([title, body]) => `<article class="card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></article>`).join("\n          ");
  const careerLanguageLocales = locales;
  const languageLinks = careerLanguageLocales.map((target) => `<a href="${careerUrl(target)}" data-lang-link="${target.key}"${target.key === locale.key ? ' aria-current="page"' : ""}>${target.key === "zh-Hant" ? "繁中" : target.key === "zh-Hans" ? "简中" : "EN"}</a>`).join(" ");
  const scriptCopy = JSON.stringify({ fileError: copy.fileError, success: copy.success, error: copy.error });
  return `<!DOCTYPE html>
<html lang="${locale.htmlLang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${escapeAttr(copy.description)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${url}">
  ${careerAlternates()}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escapeAttr(locale.label)}">
  <meta property="og:title" content="${escapeAttr(copy.title)}">
  <meta property="og:description" content="${escapeAttr(copy.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${baseUrl}${socialShareImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttr(copy.title)}">
  <meta name="twitter:description" content="${escapeAttr(copy.description)}">
  <title>${escapeHtml(copy.title)}</title>
  <script src="${prefix}web-assets/analytics-config.js?v=${analyticsAssetVersion}" defer></script>
  <script src="${prefix}web-assets/analytics.js?v=${analyticsAssetVersion}" defer></script>
  <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
  <script type="application/ld+json">
${JSON.stringify(buildCareerSchema(locale), null, 2)}
  </script>
  <style>${sectionNavCss}
    .career-note { max-width:780px; color:var(--muted); }
    .career-form { display:grid; gap:14px; max-width:760px; padding:28px; border:1px solid var(--line); border-radius:8px; background:#fff; box-shadow:0 16px 42px rgba(20,33,61,.06); }
    .career-form h2 { margin-bottom:0; }
    .career-form label { display:grid; gap:6px; color:var(--ink); font-size:14px; font-weight:900; }
    .career-form input, .career-form select, .career-form textarea { width:100%; border:1px solid var(--line); border-radius:6px; background:#fff; color:var(--ink); font:inherit; line-height:1.4; padding:11px 12px; }
    .career-form textarea { min-height:112px; resize:vertical; }
    .career-form input:focus, .career-form select:focus, .career-form textarea:focus, .career-form a:focus-visible { outline:3px solid rgba(13,125,128,.3); outline-offset:2px; }
    .career-form .form-grid { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:12px; }
    .career-form .form-consent { grid-template-columns:auto 1fr; align-items:start; font-weight:700; }
    .career-form .form-consent input { width:auto; margin-top:5px; }
    .career-form .form-note, .career-form .form-error, .career-form .form-success { margin:0; color:var(--muted); font-size:14px; }
    .career-form .form-error { color:#a73525; font-weight:900; }
    .career-form .form-success { color:var(--forest); font-weight:900; }
    .form-trap { position:absolute; left:-10000px; width:1px; height:1px; overflow:hidden; }
    .language-links { display:flex; flex-wrap:wrap; gap:10px; font-size:13px; }
    .language-links a { color:var(--muted); }
    .language-links a[aria-current="page"] { color:var(--ink); font-weight:900; text-decoration:underline; text-underline-offset:4px; }
    @media (max-width:760px) { .career-form { padding:20px; } .career-form .form-grid { grid-template-columns:1fr; } }
  </style>
  ${subpageAssets}
</head>
<body>
  ${renderSubpageHeader(locale, prefix, { subtitle: serviceUi[locale.key].brandSmall, ctaHref: "#career-form", ctaLabel: copy.heroCta, ctaAttrs: ' data-track-event="contact_click" data-track-location="careers-nav"', active: "careers", current: "location" })}
  <main>
    <section class="hero"><div class="wrap"><span class="eyebrow">${escapeHtml(copy.eyebrow)}</span><h1>${escapeHtml(copy.h1)}</h1><p>${escapeHtml(copy.intro)}</p><div class="actions"><a class="button primary" href="#career-form" data-track-event="contact_click" data-track-location="careers-hero">${escapeHtml(copy.heroCta)}</a></div></div></section>
    ${recruitment.approved ? `<section><div class="wrap"><h2>${locale.key === "en" ? "Interested in livestream creator partnerships?" : locale.key === "zh-Hans" ? "想了解直播主合作？" : "想了解直播主合作？"}</h2><p>${locale.key === "en" ? "Explore opportunities for Taiwan creators. Registration is available in Traditional Chinese." : locale.key === "zh-Hans" ? "年满18岁、对直播有兴趣的创作者，可至繁体中文专页了解条件与登记合作意愿。" : "年滿18歲、對直播有興趣的創作者，可至專頁了解條件與登記合作意願。"}</p><a class="button" href="/tw-creator-recruitment/">${locale.key === "en" ? "Taiwan livestream creator registration" : locale.key === "zh-Hans" ? "台湾直播主招募" : "台灣直播主招募"}</a></div></section>` : ""}
    <section><div class="wrap"><h2>${escapeHtml(copy.profileTitle)}</h2><div class="grid">${cards}</div></div></section>
    <section class="faq"><div class="wrap"><h2>${escapeHtml(copy.directionTitle)}</h2><div class="grid">${directions}</div></div></section>
    <section><div class="wrap"><h2>${escapeHtml(copy.processTitle)}</h2><div class="grid steps">${steps}</div></div></section>
    <section id="career-form"><div class="wrap"><form class="career-form" action="${prefix}api/careers" method="POST" novalidate>
      <h2>${escapeHtml(copy.formTitle)}</h2><p class="career-note">${escapeHtml(copy.formIntro)}</p>
      <div class="form-grid"><label>${escapeHtml(copy.name)}<input name="full_name" autocomplete="name" required></label><label>${escapeHtml(copy.email)}<input type="email" name="email" autocomplete="email" pattern="[^\\s@]+@[^\\s@]+\\.[^\\s@]+" required></label><label>${escapeHtml(copy.direction)}<select name="career_direction" required><option value="">${escapeHtml(copy.select)}</option>${copy.directionOptions.map((item) => `<option>${escapeHtml(item)}</option>`).join("")}</select></label><label>${escapeHtml(copy.experience)}<input name="experience_background" required></label></div>
      <input class="form-trap" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><label>${escapeHtml(copy.portfolio)}<input type="url" name="portfolio_url" inputmode="url" placeholder="https://"></label><label>${escapeHtml(copy.introLabel)}<textarea name="introduction" required></textarea></label>
      <label>${escapeHtml(copy.resume)}<input type="file" name="resume_file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" data-resume-file><span class="form-note">${escapeHtml(copy.fileNote)}</span></label>
      <label class="form-consent"><input type="checkbox" name="privacy_consent" value="agreed" required><span>${escapeHtml(copy.consent)} <a href="${prefix}privacy/passive-analytics/" target="_blank" rel="noopener noreferrer">${escapeHtml(copy.privacy)}</a></span></label>
      <div class="cf-turnstile" data-sitekey="0x4AAAAAAEJikTk921Gin-ob" data-theme="auto"></div>
      <button class="button primary" type="submit">${escapeHtml(copy.submit)}</button><a href="mailto:hr@zhenguocool.com" data-track-event="contact_click" data-track-location="careers-email">${escapeHtml(copy.emailCta)}</a><p class="form-error" data-career-error hidden></p><p class="form-success" data-career-success hidden></p>
    </form></div></section>
    <section class="faq"><div class="wrap"><h2>${escapeHtml(copy.faqTitle)}</h2><div class="grid">${faqs}</div></div></section>
    <section><div class="wrap"><h2>${escapeHtml(copy.relatedTitle)}</h2><div class="actions"><a class="button" href="${locale.isRoot ? "/" : homePath(locale)}services/kol-marketing/" data-track-event="service_cta_click" data-track-location="careers-related-service" data-service-name="kol-marketing">${escapeHtml(copy.serviceCta)}</a><a class="button" href="${locale.isRoot ? "/" : homePath(locale)}cases/korea-kol-goodme/" data-track-event="case_study_click" data-track-location="careers-related-case">${escapeHtml(copy.caseCta)}</a><a class="button" href="${contactUrl(locale)}" data-track-event="contact_click" data-track-location="careers-related-contact">${escapeHtml(copy.contactCta)}</a></div></div></section>
  </main>
  <footer><div class="wrap"><nav class="language-links" aria-label="${escapeAttr(copy.h1)}">${languageLinks}</nav><p>© 2026 ${escapeHtml(locale.label)} / ZhenguoCool. All Rights Reserved.</p></div></footer>
  <script>
    (() => {
      const form = document.querySelector(".career-form");
      if (!form) return;
      const copy = ${scriptCopy};
      const error = form.querySelector("[data-career-error]");
      const success = form.querySelector("[data-career-success]");
      const submit = form.querySelector('button[type="submit"]');
      let submitting = false;
      const track = (event) => {
        if (window.zgTrack) return window.zgTrack(event);
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event });
        return Promise.resolve();
      };
      form.addEventListener("focusin", () => track("career_form_start"), { once: true });
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (!form.reportValidity() || submitting) return;
        const file = form.elements.resume_file.files[0];
        if (file && (!/\.(pdf|doc|docx)$/i.test(file.name) || file.size > 10 * 1024 * 1024)) { error.textContent = copy.fileError; error.hidden = false; return; }
        error.hidden = true; success.hidden = true; submitting = true; submit.disabled = true;
        track("career_form_submit");
        const data = new FormData(form);
        data.delete("resume_file");
        try {
          const response = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
          if (!response.ok) throw new Error("Career form delivery failed");
          track("career_form_success");
          success.textContent = copy.success; success.hidden = false; form.reset(); if (window.turnstile) window.turnstile.reset();
        } catch (_error) { if (window.turnstile) window.turnstile.reset(); track("career_form_error"); error.textContent = copy.error; error.hidden = false; }
        finally { submitting = false; submit.disabled = false; }
      });
    })();
  </script>
</body>
</html>`;
};

const thanksUi = {
  "zh-Hant": { title: "已收到合作需求", body: "謝謝你提供專案資訊。我們會依目標市場、預算與時程整理第一版合作方向，再與你聯繫。", cta: "回到首頁" },
  "zh-Hans": { title: "已收到合作需求", body: "谢谢你提供项目信息。我们会依目标市场、预算与时程整理第一版合作方向，再与你联系。", cta: "回到首页" },
  en: { title: "Your project brief is received", body: "Thank you for sharing your project details. We will review the market, budget, and timing, then follow up with an initial direction.", cta: "Back to home" }
};

const thankYouUrl = (locale) => locale.isRoot ? `${baseUrl}thanks/` : `${locale.url}thanks/`;

const renderThankYouPage = (locale) => {
  const copy = thanksUi[locale.key];
  const prefix = locale.isRoot ? "../" : "../../";
  return `<!DOCTYPE html>
<html lang="${locale.htmlLang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${thankYouUrl(locale)}">
  <title>${escapeHtml(copy.title)} | ${escapeHtml(locale.label)}</title>
  <script src="${prefix}web-assets/analytics-config.js?v=${analyticsAssetVersion}" defer></script>
  <script src="${prefix}web-assets/analytics.js?v=${analyticsAssetVersion}" defer></script>
  <style>${serviceCss}</style>
  ${subpageAssets}
</head>
<body>
  ${renderSubpageHeader(locale, prefix, { subtitle: serviceUi[locale.key].brandSmall, ctaHref: prefix, ctaLabel: copy.cta })}
  <main><section class="hero"><div class="wrap"><span class="eyebrow">ZHENGUOCOOL</span><h1>${escapeHtml(copy.title)}</h1><p>${escapeHtml(copy.body)}</p><div class="actions"><a class="button primary" href="${prefix}">${escapeHtml(copy.cta)}</a></div></div></section></main>
  <footer><div class="wrap"><p>© 2026 ${escapeHtml(locale.label)} / ZhenguoCool. All Rights Reserved.</p></div></footer>
</body>
</html>
`;
};

fs.writeFileSync(sourcePath, renderHomePage(rootLocale, true));

for (const locale of locales) {
  const dir = path.join(root, locale.dir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), renderHomePage(locale));
}

for (const page of servicePages) {
  const rootDir = path.join(root, "services", page.slug);
  fs.mkdirSync(rootDir, { recursive: true });
  fs.writeFileSync(path.join(rootDir, "index.html"), addService(renderServicePage(page, rootLocale), page.slug, rootLocale));
  for (const locale of localizedServiceLocales(page)) {
    const dir = path.join(root, locale.dir, "services", page.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), addService(renderServicePage(page, locale), page.slug, locale));
  }
}

for (const study of caseStudies) {
  const rootDir = path.join(root, "cases", study.slug);
  fs.mkdirSync(rootDir, { recursive: true });
  fs.writeFileSync(path.join(rootDir, "index.html"), renderCasePage(study, rootLocale));
  for (const locale of locales) {
    const dir = path.join(root, locale.dir, "cases", study.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), renderCasePage(study, locale));
  }
}

for (const page of seoPhaseOnePages) {
  const directory = page.kind === "article" ? "insights" : "services";
  for (const locale of seoLocales) {
    const dir = locale.isRoot
      ? path.join(root, directory, page.slug)
      : path.join(root, locale.dir, directory, page.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), addService(renderSeoPage(page, locale), page.slug, locale));
  }
}

for (const locale of allLocales) {
  const dir = locale.isRoot ? path.join(root, "careers") : path.join(root, locale.dir, "careers");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), renderCareersPage(locale));
}

const rootThanksDir = path.join(root, "thanks");
fs.mkdirSync(rootThanksDir, { recursive: true });
fs.writeFileSync(path.join(rootThanksDir, "index.html"), renderThankYouPage(rootLocale));
for (const locale of locales) {
  const dir = path.join(root, locale.dir, "thanks");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), renderThankYouPage(locale));
}

const sitemapItems = [buildResources(root, analyticsAssetVersion,
  renderSubpageHeader(locales[0], '../../', {subtitle:twCopy.brandSmall,ctaHref:'/zh-tw/#contact-form',ctaLabel:'詢問合作',ctaAttrs:' data-track-event="quote_request_click" data-track-location="toolkit-nav"'})), ...writeSeasonal(fs, path, root, analyticsAssetVersion,
  renderSubpageHeader(locales[0], '../../', { subtitle: twCopy.brandSmall, ctaHref: '/zh-tw/#contact-form', ctaLabel:'詢問合作', active:'services', ctaAttrs:' data-track-event="service_cta_click" data-track-location="nav"' })), ...buildEditorialBlog(root, seoPhaseOnePages, analyticsAssetVersion), ...buildPublicTools(root, analyticsAssetVersion), ...buildCreatorRecruitment(root, analyticsAssetVersion)];
for (const locale of allLocales) {
  sitemapItems.push({ loc: locale.url, priority: locale.isRoot ? "1.0" : "0.9", alternates: homeAlternates });
}
const careerSitemapAlternates = [
  ["zh-Hant", careerUrl(locales[0])],
  ["zh-Hans", careerUrl(locales[1])],
  ["en", careerUrl(locales[2])],
  ["x-default", careerUrl(rootLocale)]
];
for (const locale of allLocales) sitemapItems.push({ loc: careerUrl(locale), priority: locale.isRoot ? "0.65" : "0.6", alternates: careerSitemapAlternates });
for (const page of servicePages) {
  const alternates = serviceAlternates(page);
  sitemapItems.push({ loc: serviceUrl(page, rootLocale), priority: "0.86", alternates });
  for (const locale of localizedServiceLocales(page)) {
    sitemapItems.push({ loc: serviceUrl(page, locale), priority: "0.82", alternates });
  }
}
for (const study of caseStudies) {
  const alternates = [
    ...locales.map((locale) => [locale.htmlLang, caseStudyUrl(study, locale)]),
    ["x-default", caseStudyUrl(study, rootLocale)]
  ];
  sitemapItems.push({ loc: caseStudyUrl(study, rootLocale), priority: "0.78", alternates });
  for (const locale of locales) {
    sitemapItems.push({ loc: caseStudyUrl(study, locale), priority: "0.74", alternates });
  }
}
for (const page of seoPhaseOnePages) {
  const alternates = [
    ...seoLocales.map((locale) => [seoLanguage(locale).hreflang, seoPageUrl(page, locale)]),
    ["x-default", seoPageUrl(page, rootLocale)]
  ];
  for (const locale of seoLocales) {
    sitemapItems.push({ loc: seoPageUrl(page, locale), priority: page.kind === "article" ? "0.76" : "0.84", lastmod: page.kind === "article" ? page.modified : undefined, alternates });
  }
}
for (const extraPath of [
  "mytools/",
  "mytools/ai-teaching-flow/",
  "mytools/ai-prompt-engineering/",
  "mytools/ai-agent-intro/",
  "mytools/codex-first-project/",
  "mytools/ai-automation-intro/",
  "mytools/n8n-workflow-reuse/",
  "mytools/ai-rag-intro/",
  "mytools/ai-methods/",
  "mytools/agentic-workflow/",
  "tools/"
]) {
  sitemapItems.push({ loc: `${baseUrl}${extraPath}`, priority: "0.6", alternates: [] });
}
const passiveAnalyticsAlternates = [
  ["zh-Hant", `${baseUrl}tools/instagram-insights-passive/`],
  ["zh-Hans", `${baseUrl}zh-cn/tools/instagram-insights-passive/`],
  ["en", `${baseUrl}en/tools/instagram-insights-passive/`],
  ["ja", `${baseUrl}ja/tools/instagram-insights-passive/`],
  ["x-default", `${baseUrl}tools/instagram-insights-passive/`]
];
for (const [toolPath, priority] of [
  ["tools/instagram-insights-passive/", "0.7"],
  ["zh-cn/tools/instagram-insights-passive/", "0.65"],
  ["en/tools/instagram-insights-passive/", "0.65"],
  ["ja/tools/instagram-insights-passive/", "0.65"]
]) {
  sitemapItems.push({ loc: `${baseUrl}${toolPath}`, priority, alternates: passiveAnalyticsAlternates });
}
const passiveAnalyticsUpdateAlternates = [
  ["zh-Hant", `${baseUrl}tools/instagram-insights-passive/updates/`],
  ["en", `${baseUrl}en/tools/instagram-insights-passive/updates/`],
  ["x-default", `${baseUrl}tools/instagram-insights-passive/updates/`]
];
for (const [toolPath, priority] of [
  ["tools/instagram-insights-passive/updates/", "0.6"],
  ["en/tools/instagram-insights-passive/updates/", "0.6"]
]) {
  sitemapItems.push({ loc: `${baseUrl}${toolPath}`, priority, alternates: passiveAnalyticsUpdateAlternates });
}
sitemapItems.push({ loc: `${baseUrl}tools/youtube-channel-metrics/`, priority: "0.7", alternates: [], noAlternatePadding: true });
const passiveAnalyticsPrivacyAlternates = [
  ["zh-Hant", `${baseUrl}privacy/passive-analytics/`],
  ["en", `${baseUrl}en/privacy/passive-analytics/`],
  ["x-default", `${baseUrl}privacy/passive-analytics/`]
];
for (const privacyPath of ["privacy/passive-analytics/", "en/privacy/passive-analytics/"]) {
  sitemapItems.push({ loc: `${baseUrl}${privacyPath}`, priority: "0.4", changefreq: "yearly", alternates: passiveAnalyticsPrivacyAlternates });
}
const passiveAnalyticsTermsAlternates = [
  ["zh-Hant", `${baseUrl}terms/passive-analytics/`],
  ["en", `${baseUrl}en/terms/passive-analytics/`],
  ["x-default", `${baseUrl}terms/passive-analytics/`]
];
for (const termsPath of ["terms/passive-analytics/", "en/terms/passive-analytics/"]) {
  sitemapItems.push({ loc: `${baseUrl}${termsPath}`, priority: "0.4", changefreq: "yearly", alternates: passiveAnalyticsTermsAlternates });
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapItems.map((item) => `  <url>\n    <loc>${item.loc}</loc>${item.lastmod ? `\n    <lastmod>${item.lastmod}</lastmod>` : ""}\n    <changefreq>${item.changefreq || "monthly"}</changefreq>\n    <priority>${item.priority}</priority>\n${item.alternates.map(([hreflang, href]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`).join("\n")}${item.noAlternatePadding ? "" : "\n"}  </url>`).join("\n")}\n</urlset>\n`;
fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap);

const robots = `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}sitemap.xml\n`;
fs.writeFileSync(path.join(root, "robots.txt"), robots);

console.log(`Built ${locales.length} locale pages, ${servicePages.reduce((count, page) => count + 1 + localizedServiceLocales(page).length, 0)} service pages, ${caseStudies.length * allLocales.length} case pages, ${seoPhaseOnePages.length * seoLocales.length} phase-one SEO pages, thank-you pages, sitemap.xml, robots.txt, and shared GA4 tracking`);
