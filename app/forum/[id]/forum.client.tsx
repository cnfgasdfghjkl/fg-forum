"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Comments } from "@fuma-comment/react";
import type { Group } from "../../../lib/groups";
import { UI } from "../../../lib/groups";
import { ZH, EN } from "../../../lib/translations";

const signIn = () => {
  window.location.href = `/api/comments/oauth/login?return=${encodeURIComponent(window.location.href)}`;
};

export function ForumPageClient({ group, ui }: { group: Group; ui: typeof UI }) {
  const [lang, setLang] = useState<"zh" | "en">("zh");

  useEffect(() => {
    const saved = localStorage.getItem("fg-lang") as "zh" | "en" | null;
    if (saved) setLang(saved);
  }, []);

  const t = ui[lang];

  return (
    <main className="min-h-screen w-full bg-slate-50 text-slate-900">
      <header className="w-full border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
        <div className="flex w-full items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link href="/" className="shrink-0 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-100">
              {t.backHome}
            </Link>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold sm:text-xl">{group[lang].name}</h1>
              <p className="truncate text-xs text-slate-500 sm:text-sm">{group[lang].desc}</p>
            </div>
          </div>
          <button
            onClick={() => {
              const next = lang === "zh" ? "en" : "zh";
              setLang(next);
              localStorage.setItem("fg-lang", next);
            }}
            className="shrink-0 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
          >
            🌐 {lang === "zh" ? "EN" : "中文"}
          </button>
        </div>
      </header>

      <div className="w-full px-3 py-5 sm:px-5">
        <div className="mb-4 w-full rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-800">
          💡 {t.loginTip}
        </div>
        <div className="w-full rounded-xl border border-slate-200 bg-white p-3 sm:p-6">
          <Comments
            page={`fg-forum/${group.id}`}
            className="w-full"
            apiUrl="/api/comments"
            mention={{ enabled: true }}
            auth={{ type: "api", signIn }}
            translations={lang === "zh" ? ZH : EN}
          />
        </div>
      </div>

      <footer className="w-full border-t border-slate-200 px-6 py-6 text-center text-sm text-slate-400">
        {t.poweredBy}
      </footer>
    </main>
  );
}
