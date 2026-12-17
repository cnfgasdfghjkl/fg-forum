// 论坛分组定义，中英文分别手写（不是机器翻译，长度与语气按各自语言重写）
export type Group = {
  id: string;
  zh: { name: string; desc: string };
  en: { name: string; desc: string };
  section: "game" | "code" | "translate" | "lounge";
};

export const SECTIONS = {
  game: { zh: "游戏专区", en: "Gaming" },
  code: { zh: "代码专区", en: "Coding" },
  translate: { zh: "翻译专区", en: "Translation" },
  lounge: { zh: "其他", en: "Others" },
} as const;

export const GROUPS: Group[] = [
  // ---- Gaming ----
  { id: "game", section: "game",
    zh: { name: "游戏综合", desc: "聊游戏相关的一切，新游、攻略、吐槽都在这里。" },
    en: { name: "Gaming General", desc: "Talk about anything games — new releases, guides, and hot takes." } },
  { id: "game-minecraft", section: "game",
    zh: { name: "Minecraft", desc: "玩法、模组、服务器、建筑作品，一起交流方块世界。" },
    en: { name: "Minecraft", desc: "Gameplay, mods, servers, and builds — share your blocky creations." } },
  { id: "game-honor", section: "game",
    zh: { name: "王者荣耀", desc: "版本更新、英雄出装、排位上分，召唤师集合。" },
    en: { name: "Honor of Kings", desc: "Patches, builds, and ranked grind — summoners gather here." } },
  { id: "game-peg", section: "game",
    zh: { name: "和平精英", desc: "战术配合、枪械搭配、赛季资讯，分享你的吃鸡瞬间。" },
    en: { name: "Game for Peace / PUBG Mobile", desc: "Squad tactics, weapon loadouts, and season news — share your Chicken Dinner." } },
  { id: "game-other", section: "game",
    zh: { name: "其他游戏", desc: "不在上面的游戏都来这里聊，主机、手游、独立游戏都可以。" },
    en: { name: "Other Games", desc: "Anything not listed — console, mobile, or indie gems, all welcome." } },

  // ---- Coding ----
  { id: "code", section: "code",
    zh: { name: "代码综合", desc: "编程话题、工具分享、报错求助，开发者互相交流。" },
    en: { name: "Coding General", desc: "Programming topics, tool shares, and debugging help — devs talk shop." } },
  { id: "code-python", section: "code",
    zh: { name: "Python", desc: "语法、库、爬虫、数据分析，Python 相关问题都在这里。" },
    en: { name: "Python", desc: "Syntax, libraries, scraping, and data — all things Python." } },
  { id: "code-web", section: "code",
    zh: { name: "Web 前端", desc: "HTML/CSS/JS、React、Vue、Next.js，前端技术与设计交流。" },
    en: { name: "Web Frontend", desc: "HTML/CSS/JS, React, Vue, Next.js — frontend craft and design." } },
  { id: "code-android", section: "code",
    zh: { name: "Android", desc: "安卓开发、Termux、Root、刷机，折腾手机一起来。" },
    en: { name: "Android", desc: "Android dev, Termux, rooting, and ROM flashing — for tinkerers." } },
  { id: "code-other", section: "code",
    zh: { name: "其他语言", desc: "Java、C++、Go、Rust 等其他编程语言的讨论区。" },
    en: { name: "Other Languages", desc: "Java, C++, Go, Rust, and other languages have a home here." } },

  // ---- Translation ----
  { id: "translate", section: "translate",
    zh: { name: "翻译综合", desc: "外文翻译相关的话题、工具与经验分享。" },
    en: { name: "Translation General", desc: "Translation topics, tools, and experience sharing." } },
  { id: "translate-en", section: "translate",
    zh: { name: "英译中", desc: "英文资料、文章、歌词翻译，帮你读懂英文内容。" },
    en: { name: "English → Chinese", desc: "Translate English docs, articles, and lyrics into Chinese." } },
  { id: "translate-jp", section: "translate",
    zh: { name: "日译中", desc: "日文内容翻译，动漫、游戏、文档都可以拿来讨论。" },
    en: { name: "Japanese → Chinese", desc: "Japanese content translation — anime, games, and documents." } },
  { id: "translate-ask", section: "translate",
    zh: { name: "翻译求助", desc: "不懂的外文句子、段落，发出来大家一起帮忙。" },
    en: { name: "Translation Help", desc: "Stuck on a foreign sentence or paragraph? Post it and get help." } },

  // ---- Others ----
  { id: "lounge", section: "lounge",
    zh: { name: "灌水闲聊", desc: "什么都能聊，随便水一水的地方。" },
    en: { name: "Lounge", desc: "Chat about anything and everything — the off-topic corner." } },
];

export function getGroup(id: string): Group | undefined {
  return GROUPS.find((g) => g.id === id);
}

// UI 文案，中英分别手写
export const UI = {
  zh: {
    brand: "FG 论坛",
    tagline: "用 GitHub 账号登录 · 支持回复和点赞 · 评论保存在公开仓库",
    chooseLang: "选择语言 / Choose Language",
    chooseLangDesc: "第一次进入，请选择你使用的语言",
    chinese: "简体中文",
    english: "English",
    enter: "进入论坛",
    nav: "分组导航",
    defaultForum: "默认论坛",
    setDefault: "设为默认",
    currentDefault: "当前默认",
    viewForum: "进入论坛 →",
    backHome: "← 返回主页",
    home: "主页",
    changeLang: "切换语言",
    noDefault: "还没设置默认论坛，点分组进入或设一个默认。",
    poweredBy: "评论系统由开源技术驱动 · 数据存储于公开讨论区",
    notFound: "没有这个分区",
    notFoundDesc: "回到主页看看别的分组吧。",
    loginTip: "登录后即可回复、点赞，评论会同步到 GitHub。",
  },
  en: {
    brand: "FG Forum",
    tagline: "Sign in with GitHub · Comments live in GitHub Discussions · Replies & reactions supported",
    chooseLang: "Choose Language / 选择语言",
    chooseLangDesc: "Pick the language you prefer to continue",
    chinese: "简体中文 (Chinese)",
    english: "English",
    enter: "Enter Forum",
    nav: "Categories",
    defaultForum: "Default forum",
    setDefault: "Set as default",
    currentDefault: "Current default",
    viewForum: "Open forum →",
    backHome: "← Back home",
    home: "Home",
    changeLang: "Change language",
    noDefault: "No default forum yet — open a category or set one as default.",
    poweredBy: "Powered by fuma-comment + GitHub Discussions",
    notFound: "Category not found",
    notFoundDesc: "Head back home and pick another category.",
    loginTip: "Sign in to reply and react — comments sync to GitHub.",
  },
} as const;

export type Lang = "zh" | "en";
