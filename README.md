# 智械宝贝 v3 锐利版 Web PPT

这个分支的根目录现在部署 `ppt/presentation` 中生成的 Web PPT。旧的根目录网页 PPT 已备份到：

`backups/web-ppt-before-ppt-promotion-20260707/`

`ppt/` 目录保留文字稿与结构稿：

- `ppt/article.md`
- `ppt/outline.md`
- `ppt/script.md`
- `ppt/智械宝贝 PPT v3 · 锐利版愿景前半部分稿.md`

## 本地运行

```bash
npm ci
npm run dev
npm run build
```

构建时 Vite base 会切到 `/mech-claw-roadshow/`，用于 GitHub Pages 项目站点。

## 部署

`.github/workflows/deploy.yml` 会在 `main` 和 `zhixie-baobei-v3-vision-ppt` 分支 push 时构建根目录项目，并把 `dist/` 发布到 GitHub Pages。
