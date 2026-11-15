// 所有页面文案都在这里。占位内容已按真实结构写，标了 [待补] 的地方是需要法务/运营补齐的。
// 品牌名、域名、邮箱等不要在正文里写死，用 {{BRAND}} {{CONTACT_EMAIL}} 这类占位符，构建时统一替换。

export const pages = [
  /* ---------------------------------- EN ---------------------------------- */
  {
    id: 'home',
    lang: 'en',
    path: '/',
    alt: '/zh/',
    nav: 'Home',
    title: '{{BRAND}} — Paint on the surface of 3D models',
    description:
      '{{BRAND}} is an iPad app for painting directly on the surface of 3D models, with Apple Pencil support.',
    body: `
<p class="eyebrow">iPad · Apple Pencil</p>
<h1>Paint on the surface<br>of 3D models.</h1>
<p class="lead">{{BRAND}} turns a blank 3D figure into something that is yours. Spin it, pick a brush, and paint straight onto the surface — no texture maps, no desktop software.</p>

<div class="cards">
  <a class="card" href="/privacy/">
    <span class="card-kicker">Legal</span>
    <span class="card-title">Privacy Policy</span>
    <span class="card-text">What the app stores, what it never collects, and how to reach us.</span>
  </a>
  <a class="card" href="/terms/">
    <span class="card-kicker">Legal</span>
    <span class="card-title">Terms of Service</span>
    <span class="card-text">Subscriptions, purchases, your own creations, and the rules of use.</span>
  </a>
  <a class="card" href="/support/">
    <span class="card-kicker">Help</span>
    <span class="card-title">Support</span>
    <span class="card-text">Restore a purchase, cancel a subscription, or ask us anything.</span>
  </a>
</div>

<h2>Status</h2>
<p>{{BRAND}} is in development. This site is the permanent home for the app's legal and support pages; the product pages will fill in as we get closer to release.</p>

<h2>Contact</h2>
<p>Questions about the app or this site: <a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a>.</p>
`,
  },
  {
    id: 'privacy',
    lang: 'en',
    path: '/privacy/',
    alt: '/zh/privacy/',
    nav: 'Privacy',
    title: 'Privacy Policy — {{BRAND}}',
    description: 'How {{BRAND}} handles your information.',
    body: `
<h1>Privacy Policy</h1>
<p class="meta">Effective {{EFFECTIVE_DATE}} · Last updated {{UPDATED_DATE}}</p>
<p class="lead">{{BRAND}} is built to work on your device. This page explains what information the app handles, what it does not, and the choices you have.</p>

<h2>1. Information stored on your device</h2>
<p>Your artwork, paint sessions, imported models and app settings are stored locally on your iPad. We do not require an account to use {{BRAND}}.</p>

<h2>2. Information we do not collect</h2>
<p>We do not ask for your name, email address, phone number, contacts, photos or precise location in order to use the app. <span class="todo">To be completed: any account, cloud sync or crash-reporting feature added later must be listed here.</span></p>

<h2>3. Purchases</h2>
<p>Subscriptions and one-time purchases are processed by Apple. We receive sales and settlement reports that do not include your payment details. Apple's handling of your purchase data is described in Apple's privacy policy.</p>

<h2>4. Advertising</h2>
<p>Optional rewarded ads are served by third-party advertising partners. <span class="todo">To be completed: ad network names and SDK list.</span> These partners may receive device identifiers, IP address, coarse region and ad interaction events in order to deliver and measure an ad. On iOS, we ask for your permission through App Tracking Transparency before any cross-app tracking takes place; if you decline, ads are served without that identifier.</p>

<h2>5. Children's privacy</h2>
<p>{{BRAND}} is not directed at children. We do not knowingly collect personal information from children under 13 (under 16 where local law requires). Where our service may be reached by younger users, we apply high-privacy defaults and do not serve personalised advertising. <span class="todo">To be completed: UK Children's Code assessment.</span></p>

<h2>6. Your rights</h2>
<p>Depending on where you live, you may have the right to access, correct, delete, restrict or port your personal information, and to object to certain processing (GDPR, UK GDPR, PIPL, CCPA/CPRA and similar laws). Because your artwork stays on your device, deleting the app removes it. For any other request, write to <a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a>.</p>

<h2>7. Retention and security</h2>
<p>We keep personal information only as long as needed for the purposes above or as required by law. Data sent to our service providers is transmitted over HTTPS.</p>

<h2>8. Changes to this policy</h2>
<p>If this policy changes, we will update the date at the top of this page. Material changes will be announced in the app or on this site before they take effect.</p>

<h2>9. Contact</h2>
<p>{{LEGAL_NAME_EN}} · {{LEGAL_NAME_ZH}}<br><span class="meta">{{ENTITY_NOTE_EN}}</span><br><a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a></p>
`,
  },
  {
    id: 'terms',
    lang: 'en',
    path: '/terms/',
    alt: '/zh/terms/',
    nav: 'Terms',
    title: 'Terms of Service — {{BRAND}}',
    description: 'The terms that apply when you use {{BRAND}}.',
    body: `
<h1>Terms of Service</h1>
<p class="meta">Effective {{EFFECTIVE_DATE}} · Last updated {{UPDATED_DATE}}</p>
<p class="lead">These terms apply when you download or use {{BRAND}}. By using the app you agree to them. If you do not agree, please do not use the app.</p>

<h2>1. Licence</h2>
<p>We grant you a personal, non-transferable, non-exclusive licence to use {{BRAND}} on Apple devices that you own or control, as permitted by the App Store Terms of Service. You may not resell, redistribute, reverse engineer or extract the app's built-in 3D models, coatings or other assets.</p>

<h2>2. Your creations</h2>
<p>You keep all rights to the artwork you make with {{BRAND}}. We do not claim ownership of your paintings and we do not use them for our own purposes. You are responsible for making sure your work does not infringe anyone else's rights.</p>

<h2>3. Subscriptions and purchases</h2>
<ul>
  <li>Auto-renewable subscriptions are charged to your Apple ID at confirmation of purchase, and renew automatically unless cancelled at least 24 hours before the end of the current period.</li>
  <li>The subscription title, length and price are shown in the app before you buy. Prices include applicable tax as calculated by Apple.</li>
  <li>You can manage or cancel a subscription in your App Store account settings. Cancelling stops future renewals; the current period is not refunded.</li>
  <li>Payments, refunds and billing disputes are handled by Apple under the App Store Terms of Service. We cannot issue refunds directly.</li>
  <li>One-time purchases are tied to your Apple ID and can be restored in the app.</li>
</ul>

<h2>4. Advertising</h2>
<p>Some content can be unlocked by watching a rewarded ad. Ads are optional; the app remains usable without them, subject to the limits of the free tier.</p>

<h2>5. Acceptable use</h2>
<p>Do not use {{BRAND}} to create, store or share content that is unlawful, infringing, hateful or sexually exploitative of minors, and do not attempt to interfere with the app's operation or security.</p>

<h2>6. Intellectual property</h2>
<p>{{BRAND}}, its built-in models, official coatings, interface and trademarks belong to us or our licensors. Third-party components are used under their respective licences. <span class="todo">To be completed: third-party licence list published at /licenses/.</span></p>

<h2>7. Availability and changes</h2>
<p>We may add, change or remove features, and may update these terms. If a change materially affects your rights, we will give notice in the app or on this site. Continued use after a change means you accept it.</p>

<h2>8. Disclaimer and limitation of liability</h2>
<p>The app is provided "as is". To the extent permitted by law, we are not liable for indirect or consequential loss, or for loss of artwork caused by device failure, deletion or operating-system changes. Nothing in these terms limits rights you have under mandatory consumer law.</p>

<h2>9. Governing law</h2>
<p>These terms are governed by the laws of the People's Republic of China, and disputes are subject to the courts at our place of business. <span class="todo">To be completed: mandatory consumer-protection rules in launch regions to be confirmed by counsel.</span></p>

<h2>10. Contact</h2>
<p>{{LEGAL_NAME_EN}} · {{LEGAL_NAME_ZH}}<br><span class="meta">{{ENTITY_NOTE_EN}}</span><br><a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a></p>
`,
  },
  {
    id: 'support',
    lang: 'en',
    path: '/support/',
    alt: '/zh/support/',
    nav: 'Support',
    title: 'Support — {{BRAND}}',
    description: 'Get help with {{BRAND}}.',
    body: `
<h1>Support</h1>
<p class="lead">Something not working, or a purchase that did not unlock? Write to us and we will get back to you, usually within two business days.</p>

<p class="contact-block"><a href="mailto:{{CONTACT_EMAIL}}?subject={{BRAND}}%20support">{{CONTACT_EMAIL}}</a></p>
<p class="meta">Please include your iPad model, iOS version, and the app version if you can.</p>

<h2>Common questions</h2>

<h3>How do I cancel a subscription?</h3>
<p>Open Settings on your iPad → your Apple ID → Subscriptions → {{BRAND}} → Cancel. You keep access until the end of the period you already paid for. Deleting the app does not cancel a subscription.</p>

<h3>I reinstalled the app and my purchase is gone</h3>
<p>Open the subscription or store screen in the app and tap Restore Purchases. Purchases are tied to your Apple ID, so make sure you are signed in with the same one.</p>

<h3>Where are my paintings stored?</h3>
<p>On your iPad. Deleting the app deletes them, so export anything you want to keep first. <span class="todo">To be completed: update once export and backup ship.</span></p>

<h3>How do I request deletion of my data?</h3>
<p>Write to <a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a> with the subject "Data request". Since artwork stays on your device, removing the app removes it too.</p>

<h2>Something else</h2>
<p>Feature requests and bug reports are welcome at the same address.</p>
`,
  },

  /* ---------------------------------- ZH ---------------------------------- */
  {
    id: 'home',
    lang: 'zh',
    path: '/zh/',
    alt: '/',
    nav: '主页',
    title: '{{BRAND_ZH}} — 在 3D 模型表面直接作画',
    description: '{{BRAND_ZH}} 是一款 iPad 上的 3D 涂鸦应用，支持 Apple Pencil，在立体模型表面直接上色。',
    body: `
<p class="eyebrow">iPad · Apple Pencil</p>
<h1>在 3D 模型的表面<br>直接作画。</h1>
<p class="lead">{{BRAND_ZH}} 把一个空白素体变成你自己的作品。转一转，拿起笔，颜色直接落在模型表面——不用画贴图，不用开电脑。</p>

<div class="cards">
  <a class="card" href="/zh/privacy/">
    <span class="card-kicker">合规</span>
    <span class="card-title">隐私政策</span>
    <span class="card-text">应用存了什么、不收集什么、怎么联系我们。</span>
  </a>
  <a class="card" href="/zh/terms/">
    <span class="card-kicker">合规</span>
    <span class="card-title">服务条款</span>
    <span class="card-text">订阅与内购规则、你的作品归属、使用规范。</span>
  </a>
  <a class="card" href="/zh/support/">
    <span class="card-kicker">帮助</span>
    <span class="card-title">支持与联系</span>
    <span class="card-text">恢复购买、取消订阅，或直接问我们。</span>
  </a>
</div>

<h2>当前状态</h2>
<p>{{BRAND_ZH}} 正在开发中。本站是应用中「合规页与支持页」的固定地址，产品页会随上线进度补齐。</p>

<h2>联系我们</h2>
<p>关于应用或本站的任何问题：<a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a>。</p>
`,
  },
  {
    id: 'privacy',
    lang: 'zh',
    path: '/zh/privacy/',
    alt: '/privacy/',
    nav: '隐私政策',
    title: '隐私政策 — {{BRAND_ZH}}',
    description: '{{BRAND_ZH}} 如何收集与处理你的信息。',
    body: `
<h1>隐私政策</h1>
<p class="meta">生效日期 {{EFFECTIVE_DATE}} · 最后更新 {{UPDATED_DATE}}</p>
<p class="lead">{{BRAND_ZH}} 在设备本地完成创作。本页说明应用会处理哪些信息、不会处理哪些，以及你有哪些选择。</p>

<h2>一、保存在你设备上的信息</h2>
<p>你的作品、绘制过程、导入的模型和应用设置都保存在这台 iPad 上。使用 {{BRAND_ZH}} 不需要注册账号。</p>

<h2>二、我们不收集的信息</h2>
<p>使用应用不需要提供姓名、邮箱、手机号、通讯录、相册或精确位置。<span class="todo">待补：如后续加入账号、云同步、崩溃统计，须在此列明并同步更新</span></p>

<h2>三、购买</h2>
<p>订阅与一次性内购由 Apple 处理。我们收到的是不含你支付信息的销售与结算报表。Apple 对购买数据的处理见 Apple 隐私政策。</p>

<h2>四、广告</h2>
<p>可选的激励视频广告由第三方广告平台提供。<span class="todo">待补：广告平台名称与 SDK 清单</span> 为完成投放与效果统计，这些平台可能获取设备标识符、IP 地址、粗略地区与广告交互事件。在 iOS 上，任何跨应用追踪都需要先经过「应用跟踪透明度」授权；你拒绝后，广告仍会展示，但不使用该标识符。</p>

<h2>五、儿童隐私</h2>
<p>{{BRAND_ZH}} 不面向儿童。我们不会在明知的情况下收集未满 14 周岁儿童的个人信息。若我们的服务可能被更低龄用户接触，我们将默认采用最高隐私设置，且不投放个性化广告。<span class="todo">待补：英国 Children's Code 与儿童数据保护影响评估结论</span></p>

<h2>六、你的权利</h2>
<p>依据《个人信息保护法》《网络安全法》以及你所在地的法律（GDPR、UK GDPR、CCPA/CPRA 等），你可能有权查阅、更正、删除、限制处理、可携带你的个人信息，或反对特定处理。由于作品只存在本地，删除应用即删除作品。其他请求请写信至 <a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a>。</p>

<h2>七、保存期限与安全</h2>
<p>我们仅在实现上述目的所必需的期间内保存个人信息，或按法律要求保存。传输至服务商的数据使用 HTTPS 加密。</p>

<h2>八、政策变更</h2>
<p>政策更新时，我们会修改本页顶部的日期。重大变更会在生效前通过应用内或本页公告。</p>

<h2>九、联系方式</h2>
<p>{{LEGAL_NAME_ZH}}（{{ENTITY_NOTE_ZH}}）<br><a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a></p>
`,
  },
  {
    id: 'terms',
    lang: 'zh',
    path: '/zh/terms/',
    alt: '/terms/',
    nav: '服务条款',
    title: '服务条款 — {{BRAND_ZH}}',
    description: '使用 {{BRAND_ZH}} 时适用的条款。',
    body: `
<h1>服务条款</h1>
<p class="meta">生效日期 {{EFFECTIVE_DATE}} · 最后更新 {{UPDATED_DATE}}</p>
<p class="lead">本条款适用于你下载和使用 {{BRAND_ZH}}。开始使用即表示你同意本条款；如不同意，请停止使用。</p>

<h2>一、使用许可</h2>
<p>我们授予你一项个人的、不可转让、非独占的许可，允许你在自己拥有或控制的 Apple 设备上使用 {{BRAND_ZH}}，具体以 App Store 服务条款为准。你不得转售、再分发、反向工程应用，或提取应用内置的 3D 模型、官方涂装及其他素材。</p>

<h2>二、你的作品</h2>
<p>你用 {{BRAND_ZH}} 创作的作品，权利归你。我们不主张对你作品的所有权，也不会将其用于自身用途。你需自行确保作品不侵犯他人权利。</p>

<h2>三、订阅与内购</h2>
<ul>
  <li>自动续订订阅在确认购买时从你的 Apple ID 扣款，并在每个周期结束前 24 小时内自动续订，除非你在此之前取消。</li>
  <li>购买前，应用内会显示订阅名称、时长与价格；价格已包含 Apple 计算的适用税费。</li>
  <li>你可以在 App Store 账号设置中管理或取消订阅。取消后不再续订，当期费用不退。</li>
  <li>付款、退款与账单争议由 Apple 依 App Store 服务条款处理，我们无法直接退款。</li>
  <li>一次性内购绑定你的 Apple ID，可在应用内恢复购买。</li>
</ul>

<h2>四、广告</h2>
<p>部分内容可通过观看激励视频解锁。广告是可选的，不看广告仍可使用应用，但受免费额度限制。</p>

<h2>五、使用规范</h2>
<p>不得使用 {{BRAND_ZH}} 创作、存储或分享违法、侵权、仇恨或涉及对未成年人性剥削的内容，不得干扰应用的正常运行或安全机制。</p>

<h2>六、知识产权</h2>
<p>{{BRAND_ZH}}、内置模型、官方涂装、界面与商标归我们或我们的许可方所有。第三方组件依其各自许可使用。<span class="todo">待补：第三方许可清单页 /zh/licenses/</span></p>

<h2>七、服务变更</h2>
<p>我们可能增加、调整或下线功能，并更新本条款。若变更实质影响你的权利，我们会在应用内或本页提前公告。变更后继续使用视为接受。</p>

<h2>八、免责与责任限制</h2>
<p>应用按「现状」提供。在法律允许的范围内，我们不对间接损失或后果性损失负责，也不对因设备故障、误删或系统升级导致的作品丢失负责。本条款不限制你依强制性消费者保护法享有的权利。</p>

<h2>九、适用法律</h2>
<p>本条款适用中华人民共和国法律，争议由我们营业所在地有管辖权的人民法院管辖。<span class="todo">待补：出海地区的强制消费者保护条款需法务确认</span></p>

<h2>十、联系方式</h2>
<p>{{LEGAL_NAME_ZH}}（{{ENTITY_NOTE_ZH}}）<br><a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a></p>
`,
  },
  {
    id: 'support',
    lang: 'zh',
    path: '/zh/support/',
    alt: '/support/',
    nav: '支持与联系',
    title: '支持与联系 — {{BRAND_ZH}}',
    description: '获取 {{BRAND_ZH}} 的帮助。',
    body: `
<h1>支持与联系</h1>
<p class="lead">遇到问题，或购买后没有解锁？写信给我们，通常两个工作日内回复。</p>

<p class="contact-block"><a href="mailto:{{CONTACT_EMAIL}}?subject={{BRAND_ZH}}%20%E6%94%AF%E6%8C%81">{{CONTACT_EMAIL}}</a></p>
<p class="meta">如果能附上 iPad 型号、iOS 版本和应用版本号，会更快定位。</p>

<h2>常见问题</h2>

<h3>怎么取消订阅？</h3>
<p>打开 iPad 的「设置」→ 你的 Apple ID →「订阅」→ {{BRAND_ZH}} →「取消订阅」。已付费用的剩余期限仍可使用。仅删除应用不会取消订阅。</p>

<h3>重装后购买不见了</h3>
<p>在应用的订阅或商店页面点「恢复购买」。内购绑定 Apple ID，请确认登录的是同一个账号。</p>

<h3>我的作品存在哪里？</h3>
<p>存在这台 iPad 上。删除应用会一并删除，请先导出需要保留的作品。<span class="todo">待补：导出与备份能力上线后更新此条</span></p>

<h3>如何申请删除我的数据？</h3>
<p>写信至 <a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a>，标题注明「数据请求」。由于作品保存在本地，卸载应用即已删除。</p>

<h2>其他</h2>
<p>功能建议与问题反馈也发同一个邮箱。</p>
`,
  },
];

export const notFound = {
  en: {
    title: 'Page not found — {{BRAND}}',
    body: `<h1>Page not found</h1><p class="lead">That page does not exist. Try the <a href="/">home page</a>.</p>`,
  },
  zh: {
    title: '页面不存在 — {{BRAND_ZH}}',
    body: `<h1>页面不存在</h1><p class="lead">这个地址没有内容，回<a href="/zh/">主页</a>看看。</p>`,
  },
};
