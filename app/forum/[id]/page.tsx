import { notFound } from "next/navigation";
import { getGroup, GROUPS, UI } from "../../../lib/groups";
import { ForumPageClient } from "./forum.client";

export function generateStaticParams() {
  return GROUPS.map((g) => ({ id: g.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const g = getGroup(id);
  return { title: g ? `${g.zh.name} / ${g.en.name} — FG Forum` : "FG Forum" };
}

export default async function ForumPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const group = getGroup(id);
  if (!group) notFound();
  return <ForumPageClient group={group} ui={UI} />;
}
