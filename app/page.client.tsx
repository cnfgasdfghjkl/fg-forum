"use client";

import { Comments } from "@fuma-comment/react";

const signIn = () => {
  window.location.href = `/api/comments/oauth/login?return=${encodeURIComponent(window.location.href)}`;
};

/** 每个分组对应一个 page => GitHub 里一个 Discussion 主题帖 */
export function ForumComments({ page }: { page: string }) {
  return (
    <Comments
      page={page}
      className="w-full"
      apiUrl="/api/comments"
      mention={{ enabled: true }}
      auth={{ type: "api", signIn }}
    />
  );
}
