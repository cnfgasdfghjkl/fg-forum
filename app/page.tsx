import { HomeClient } from "./page.client";
import { GROUPS, UI } from "../lib/groups";

export const metadata = { title: "FG 论坛 / FG Forum" };

export default function Home() {
  return <HomeClient groups={GROUPS} ui={UI} />;
}
