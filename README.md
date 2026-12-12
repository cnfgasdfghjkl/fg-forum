# FG 论坛

基于 [fuma-comment](https://github.com/fuma-nama/fuma-comment) + `@fuma-comment/github-discussions` 的社区论坛。
评论、回复、点赞、登录全部由 GitHub Discussions 承载，无需数据库。

## 分组

- **游戏**：综合 / Minecraft / 王者荣耀 / 和平精英 / 其他游戏
- **代码**：综合 / Python / Web 前端 / Android / 其他语言
- **翻译**：综合 / 英译中 / 日译中 / 翻译求助
- **其他**：灌水闲聊

每个分组对应 GitHub 里的一个 Discussion 主题帖。

## 部署到 Vercel

1. Fork / 用本仓库，在 Vercel Import。
2. 先在 GitHub 仓库 Settings 里**开启 Discussions**，建一个分类（比如 `Forum`，选 "General" 类型）。
3. 创建 GitHub OAuth App：https://github.com/settings/developers
   - Homepage URL: `https://fgnb.bbroot.com`
   - Authorization callback URL: `https://fgnb.bbroot.com/api/comments/oauth/callback`
   - 拿到 Client ID / Client Secret
4. 创建一个 classic PAT（勾 `public_repo`），作为 `GITHUB_READ_TOKEN`。
5. Vercel Project Settings → Environment Variables 填入 `.env.example` 里所有变量：
   - `GITHUB_REPO=cnfgasdfghjkl/fg-forum`
   - `GITHUB_REPO_ID=R_kgDOWQntsw`
   - `GITHUB_CATEGORY` = 你建的分类名
   - `GITHUB_CATEGORY_ID` = 分类 node id（DIC_...）
   - `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` = OAuth App
   - `GITHUB_TOKEN_SECRET` = 随机串
   - `GITHUB_OWNER=cnfgasdfghjkl`
   - `GITHUB_READ_TOKEN` = PAT
6. Deploy，绑定域名。

## 获取分类 ID

```bash
gh api graphql -f query='{ repository(owner:"cnfgasdfghjkl", name:"fg-forum"){ id discussionCategories(first:25){nodes{ id name }} } }'
```
