"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GROUPS, SECTIONS, UI, type Lang, type Group } from "../lib/groups";

type Props = { groups: Group[]; ui: typeof UI };

export function HomeClient({ groups, ui }: Props) {
  const [lang, setLang] = useState<Lang | null>(null);
  const [defaultId, setDefaultId] = useState<string | null>(null);

  useEffect(() => {
    const savedLang = localStorage.getItem("fg-lang") as Lang | null;
    const savedDefault = localStorage.getItem("fg-default-forum");
    setLang(savedLang);
    setDefaultId(savedDefault);
  }, []);

  function chooseLang(l: Lang) {
    localStorage.setItem("fg-lang", l);
    setLang(l);
  }
  function setDefault(id: string) {
    localStorage.setItem("fg-default-forum", id);
    setDefaultId(id);
  }
  function changeLang() {
    localStorage.removeItem("fg-lang");
    setLang(null);
  }

  // 语言选择界面
  if (lang === null) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sky-50 to-white px-6">
        <div className="w-full max-w-lg rounded-2xl border border-sky-200 bg-white p-10 text-center shadow-sm">
          <div className="mb-3 text-4xl">🌐</div>
          <h1 className="text-2xl font-bold text-slate-800">{ui.zh.chooseLang}</h1>
          <p className="mt-2 text-sm text-slate-500">{ui.zh.chooseLangDesc}</p>
          <div className="mt-8 flex flex-col gap-3">
            <button onClick={() => chooseLang("zh")} className="rounded-xl bg-sky-600 px-6 py-4 text-lg font-semibold text-white transition hover:bg-sky-700">
              简体中文
            </button>
            <button onClick={() => chooseLang("en")} className="rounded-xl border-2 border-sky-600 px-6 py-4 text-lg font-semibold text-sky-700 transition hover:bg-sky-50">
              English
            </button>
          </div>
        </div>
      </main>
    );
  }

  const t = ui[lang];
  const def = defaultId ? groups.find((g) => g.id === defaultId) : null;
  const sections = ["game", "code", "translate", "lounge"] as const;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-6 py-6">
        <div className="flex w-full items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">⚔ {t.brand}</h1>
            <p className="mt-1 text-sm text-slate-500">{t.tagline}</p>
          </div>
          <button onClick={changeLang} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-100">
            🌐 {t.changeLang}
          </button>
        </div>
      </header>

      <div className="w-full px-4 py-8 sm:px-6">
        {/* 默认论坛卡片 */}
        <section className="mb-10 rounded-2xl border border-sky-200 bg-gradient-to-r from-sky-50 to-white p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-sky-600">{t.defaultForum}</h2>
          {def ? (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xl font-bold">{def[lang].name}</div>
                <div className="mt-1 text-sm text-slate-500">{def[lang].desc}</div>
              </div>
              <Link href={`/forum/${def.id}`} target="_blank" className="rounded-lg bg-sky-600 px-5 py-3 font-semibold text-white hover:bg-sky-700">
                {t.viewForum}
              </Link>
            </div>
          ) : (
            <p className="mt-3 text-sm text-slate-500">{t.noDefault}</p>
          )}
        </section>

        {/* 分组列表（点进去独立页面） */}
        {sections.map((sec) => (
          <section key={sec} className="mb-10">
            <h2 className="mb-4 text-lg font-bold text-slate-700">{SECTIONS[sec][lang]}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {groups.filter((g) => g.section === sec).map((g) => (
                <div key={g.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition hover:border-sky-300 hover:shadow-sm">
                  <Link href={`/forum/${g.id}`} target="_blank" className="block">
                    <h3 className="text-base font-semibold text-slate-800 hover:text-sky-600">{g[lang].name}</h3>
                    <p className="mt-2 min-h-[40px] text-sm text-slate-500">{g[lang].desc}</p>
                  </Link>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <Link href={`/forum/${g.id}`} target="_blank" className="text-sm font-medium text-sky-600 hover:underline">{t.viewForum}</Link>
                    <button
                      onClick={() => setDefault(g.id)}
                      className={`rounded-md px-2 py-1 text-xs ${defaultId === g.id ? "bg-sky-100 text-sky-700" : "text-slate-400 hover:bg-slate-100"}`}
                    >
                      {defaultId === g.id ? `✓ ${t.currentDefault}` : t.setDefault}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <footer className="border-t border-slate-200 px-6 py-6 text-center text-sm text-slate-400">
        {t.poweredBy}
      </footer>
    </main>
  );
}
