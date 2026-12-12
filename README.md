# 在线工具箱

用 Astro 和 Tailwind CSS 构建的简体中文在线工具站。首个工具是批量密码生成器，支持长度范围、字符组、必含字符和排除字符。生成在浏览器内完成，配置修改时保存在当前浏览器。

## 本地运行

需要 Node.js 22.22.3 或以上版本。

```sh
npm ci
npm run dev
npm run check
npm run build
```

`npm run preview` 可预览 `dist/` 中的静态构建。

## 页面与 SEO

- `/` 提供工具目录，`/tools/password-generator` 提供密码生成器。
- 正式访问地址和默认元数据在 `src/config.yaml` 中。每个工具页提供独立的中文标题和描述。构建会按正式域名生成 canonical、分享卡片、站点地图和 robots.txt。
- 博客和 RSS 目前关闭。发布原创文章时，可在 `src/config.yaml` 中启用博客，并把内容放在 `src/data/post/`。

本项目基于 [AstroWind](https://github.com/arthelokyo/astrowind)。许可证见 [LICENSE.md](LICENSE.md)。
