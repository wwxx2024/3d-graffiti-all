# 官网 / 合规页（临时占位版）

App Store 需要的**隐私政策、服务条款、支持页**，加一个主页。当前是占位内容，地址与结构已经按正式版定好，以后只换正文、不换链接。

## 〇、当前这套配置（已定，不要再改）

| 项 | 值 |
|---|---|
| 产品代号 | `3D Graffiti - All` |
| 正式域名 | `https://3dgraffiti-all.all-appp.com` |
| 二级域名（阿里云主机记录） | `3dgraffiti-all` |
| 主域 | `all-appp.com`（域名在阿里云，DNS 也在阿里云 `dns1/dns2.hichina.com`） |
| GitHub 仓库 | `wwxx2024/3d-graffiti-all` |
| Cloudflare Pages 项目名 | `3d-graffiti-all` → 部署后域名 `3d-graffiti-all.pages.dev` |
| 阿里云 CNAME 记录值 | `3d-graffiti-all.pages.dev` |
| 主体 | 肥球&胖虎工作室（个人开发者，Apple 个人账号） |
| 邮箱 | `all-appp_games@hotmail.com`（建议以后换成 `support@all-appp.com`） |

## 一、页面清单

| URL | 内容 | 用途 |
|---|---|---|
| `/` | 主页（英文） | 营销 URL（可选）、对外入口 |
| `/privacy/` | Privacy Policy | **App Store Connect 必填：隐私政策 URL** |
| `/terms/` | Terms of Service | **订阅类 App 必填**（App 描述或 EULA 字段） |
| `/support/` | 支持与联系 | **App Store Connect 必填：支持 URL** |
| `/zh/...` | 以上四页的简体中文版 | 中国区上架要求中文隐私政策 |
| `/404.html` | 中英双语 404 | — |

## 二、改哪里

只改两个文件，然后重新构建：

- `site.config.json` —— 品牌名、公司名、域名、邮箱、生效日期、`draft` 开关
- `content.mjs` —— 各页正文

```bash
node build.mjs       # 输出到 dist/
python3 -m http.server 4173 --directory dist   # 本地预览 http://127.0.0.1:4173
```

**改名只需改 `site.config.json` 一处**：品牌名、页脚公司名、页面标题、canonical、页脚邮箱全部跟着变。URL 里不含品牌名，所以 App 内已经写死的链接不受影响。

## 三、部署到 Cloudflare Pages（一次性，约 10 分钟）

> 前置：GitHub 上有 `wwxx2024/3d-graffiti-all` 仓，代码已推送。

1. Cloudflare 注册/登录 → Dashboard → **Workers & Pages → Create → Pages → Connect to Git**
2. 授权 GitHub，选仓库 `3d-graffiti-all`
3. 构建设置**必须照抄**：

| 字段 | 值 |
|---|---|
| Project name | `3d-graffiti-all` |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | `node build.mjs` |
| Build output directory | `dist` |
| Root directory | （留空） |

4. **Save and Deploy**。等 1 分钟左右，用 `https://3d-graffiti-all.pages.dev` 验证四页能打开
5. **Custom domains → Set up a custom domain** → 填 `3dgraffiti-all.all-appp.com` → 它会提示你需要一条 CNAME
6. 回阿里云加那条记录（见下），然后再回来点验证，证书自动签发

**阿里云要加的那条记录**（云解析 DNS → all-appp.com → 解析设置 → 添加记录）：

| 字段 | 值 |
|---|---|
| 记录类型 | `CNAME` |
| 主机记录 | `3dgraffiti-all` |
| 解析线路 | `默认` |
| 记录值 | `3d-graffiti-all.pages.dev` |
| TTL | `10 分钟` |

> 只加这一条，`@` 和 `www` 的现有记录（现在是 Vercel）一律不动。

> `_headers` 会被 Pages 自动识别（安全响应头 + 静态资源长缓存），不用额外配置。
>
> 如果构建时报 Node 版本问题：项目 Settings → Environment variables 加一条 `NODE_VERSION = 22` 再重试。构建脚本只用了 Node 标准库，不需要 `npm install`。

**为什么不直接用 Cloudflare 送的 `xxx.pages.dev`**：那个域名在国内被 DNS 污染，打不开；Vercel 的 `xxx.vercel.app` 同理。绑自定义域名后国内可访问（无大陆节点，速度一般、会波动）。这正好对上你记的「域名设置的问题，其实能访问」。

## 四、填到 App Store Connect 的哪个字段

| 字段 | 填什么 |
|---|---|
| App 隐私 → 隐私政策 URL | `https://3dgraffiti-all.all-appp.com/privacy/` |
| 支持 URL | `https://3dgraffiti-all.all-appp.com/support/` |
| 营销 URL（可选） | `https://3dgraffiti-all.all-appp.com/` |
| App 描述 | 末尾加一行 Terms of Use 链接（可直接用 Apple 标准 EULA：`https://www.apple.com/legal/internet-services/itunes/dev/stdeula/`，也可以指向 `/terms/`） |
| App 内订阅页 | 订阅名称、时长、价格 + 隐私政策 + 服务条款，两个链接都要有 |

## 五、上线前必须做完的事

- [ ] `site.config.json` 里 `draft` 改成 `false`（去掉顶部黄色占位条）
- [ ] `node build.mjs` 会打印还有几处「待补」，全部替换（广告平台、SDK 清单、儿童合规结论、第三方许可、适用法律）
- [ ] `origin` 已设为 `https://3dgraffiti-all.all-appp.com`；换域名时再改，`contactEmail` 换成真实可用邮箱（现在是 hotmail 个人邮箱，建议改 `support@域名`）
- [ ] `effectiveDate` / `lastUpdated` 换成正式日期
- [ ] 法务过一遍中英文两版（两版内容要一致）
- [ ] 定名后替换 `brand` / `brandZh`，重跑构建

## 六、备案（并行推进，和本站不冲突）

| 项 | 什么时候需要 | 现状 |
|---|---|---|
| 网站 ICP 备案 | 域名解析到**中国大陆**服务器才需要。当前在 Cloudflare Pages（境外）→ **不需要** | 未办 |
| App 备案（工信部） | **中国区上架必须**，App Store Connect 要填备案号；与网站是两条线 | 未办 |
| 公安联网备案 | ICP 备案通过后 30 日内 | 未办 |

想做的时候：用腾讯云/阿里云买最小规格资源做接入 → 域名备案（1–3 周）→ 拿到备案号后把 `dist/` 直接传国内静态托管（CloudBase / OSS / COS），只改一条 DNS，页面不用改。

## 七、关于这个地基的选择

Vercel 免费版（Hobby）条款明确禁止商业用途，商用要 Pro $20/月；法律页被停站会直接导致 App Store 上的隐私政策链接 404。Cloudflare Pages 免费、允许商用、同样推 GitHub 自动部署，所以选它。
