import { ForumComments } from "./page.client";

/** 论坛分组定义：id 用于 page（=> GitHub Discussion 标题），name 显示名，desc 说明 */
const GROUPS: { id: string; name: string; desc: string; icon: string }[] = [
  // 游戏大区
  { id: "game", name: "🎮 游戏综合", desc: "聊游戏相关的一切", icon: "game" },
  { id: "game-minecraft", name: "⛏️ Minecraft", desc: "MC 玩法、模组、服务器、建筑", icon: "mc" },
  { id: "game-honor", name: "⚔️ 王者荣耀", desc: "王者荣耀讨论", icon: "honor" },
  { id: "game-peg", name: "🔫 和平精英", desc: "和平精英讨论", icon: "peg" },
  { id: "game-other", name: "🕹️ 其他游戏", desc: "其他游戏都在这里聊", icon: "other" },
  // 代码大区
  { id: "code", name: "💻 代码综合", desc: "编程话题", icon: "code" },
  { id: "code-python", name: "🐍 Python", desc: "Python 相关", icon: "py" },
  { id: "code-web", name: "🌐 Web 前端", desc: "HTML/CSS/JS/React/Next.js", icon: "web" },
  { id: "code-android", name: "🤖 Android", desc: "安卓开发、Termux、Root", icon: "android" },
  { id: "code-other", name: "🧩 其他语言", desc: "Java/C++/Go/Rust 等", icon: "lang" },
  // 翻译大区
  { id: "translate", name: "🌍 翻译综合", desc: "外文翻译相关", icon: "trans" },
  { id: "translate-en", name: "🇬🇧 英译中", desc: "英文资料、文章翻译", icon: "en" },
  { id: "translate-jp", name: "🇯🇵 日译中", desc: "日文内容翻译", icon: "jp" },
  { id: "translate-ask", name: "❓ 翻译求助", desc: "不懂的外文来这里问", icon: "ask" },
  // 其他
  { id: "lounge", name: "☕ 灌水闲聊", desc: "随便聊", icon: "lounge" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200 bg-white px-6 py-5">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-2xl font-bold tracking-tight">FG 论坛</h1>
          <p className="mt-1 text-sm text-gray-500">用 GitHub 账号登录 · 评论存于 GitHub Discussions · 支持回复与点赞</p>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 md:flex-row">
        {/* 侧边栏分组 */}
        <nav className="w-full shrink-0 md:w-64">
          <div className="sticky top-6 rounded-xl border border-gray-200 bg-white p-3">
            <div className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-gray-400">分组导航</div>
            <ul className="space-y-1">
              {GROUPS.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100 hover:text-gray-900"
                  >
                    {g.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* 各分组评论区 */}
        <div className="min-w-0 flex-1 space-y-10">
          {GROUPS.map((g) => (
            <section key={g.id} id={g.id} className="scroll-mt-6 rounded-xl border border-gray-200 bg-white p-5">
              <div className="mb-4">
                <h2 className="text-lg font-semibold">{g.name}</h2>
                <p className="mt-0.5 text-sm text-gray-500">{g.desc}</p>
              </div>
              <ForumComments page={`fg-forum/${g.id}`} />
            </section>
          ))}
        </div>
      </div>

      <footer className="border-t border-gray-200 px-6 py-6 text-center text-sm text-gray-400">
        Powered by fuma-comment + GitHub Discussions
      </footer>
    </main>
  );
}
