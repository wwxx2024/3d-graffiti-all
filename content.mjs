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
<p>Your artwork, paint sessions, imported models and app settings are stored locally on your device. We do not require an account to use {{BRAND}}.</p>

<h2>2. Information we do not collect</h2>
<p>We do not ask for your name, email address, phone number, contacts, photos or precise location in order to use the app. The current version has no account system, cloud sync or crash reporting.</p>

<h2>3. Purchases</h2>
<p>{{BRAND}} offers optional auto-renewable subscriptions (monthly and annual) and a lifetime purchase. Payment is charged to your Apple Account or Google Play account at confirmation of purchase. Subscriptions renew automatically unless canceled at least 24 hours before the end of the current period. You can manage or cancel in your store account settings. "Restore Purchases" in the app recovers purchases made with the same store account. We use an anonymous app user ID and RevenueCat to manage purchase status; RevenueCat processes purchase identifiers and transaction records on our behalf. We never receive your payment card details.</p>

<h2>4. Advertising</h2>
<p>{{BRAND}} shows reward-based video ads provided by Google AdMob to unlock selected content. Before ads are shown, we request consent through Google's User Messaging Platform (UMP), and on iOS we ask for permission to track you across apps and websites owned by other companies (ATT). If you allow tracking, Google AdMob and its partners may use device identifiers and advertising data to serve and measure personalized ads; if you decline, non-personalized ads may still be shown. You can change your tracking choice at any time in iOS Settings &gt; Privacy &amp; Security &gt; Tracking. PRO subscribers do not see ads.</p>

<h2>5. Children's privacy</h2>
<p>{{BRAND}} is not directed at children. We do not knowingly collect personal information from children under 13 (under 16 where local law requires).</p>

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

<h2>3. Purchases</h2>
<p>{{BRAND}} offers optional auto-renewable subscriptions (monthly and annual) and a lifetime purchase. Payment is charged to your Apple Account or Google Play account at confirmation of purchase. Subscriptions renew automatically unless canceled at least 24 hours before the end of the current period, and you can manage or cancel in your store account settings. "Restore Purchases" in the app recovers purchases made with the same store account. To request a refund, contact Apple Support for purchases made through the App Store, or Google Play Support for purchases made through Google Play; refunds are handled entirely by the store and are not issued by us directly.</p>

<h2>4. Advertising</h2>
<p>{{BRAND}} may show reward-based video ads provided by Google AdMob to unlock selected content. Ads are supplied by third-party advertising services under their own policies. You can choose whether to allow ad tracking through the in-app consent prompt and your device's privacy settings. PRO subscribers do not see ads.</p>

<h2>5. Acceptable use</h2>
<p>Do not use {{BRAND}} to create, store or share content that is unlawful, infringing, hateful or sexually exploitative of minors, and do not attempt to interfere with the app's operation or security.</p>

<h2>6. Intellectual property</h2>
<p>{{BRAND}}, its built-in models, official coatings, interface and trademarks belong to us or our licensors. Third-party components are used under their respective licences.</p>

<h2>7. Availability and changes</h2>
<p>We may add, change or remove features, and may update these terms. If a change materially affects your rights, we will give notice in the app or on this site. Continued use after a change means you accept it.</p>

<h2>8. Disclaimer and limitation of liability</h2>
<p>The app is provided "as is". To the extent permitted by law, we are not liable for indirect or consequential loss, or for loss of artwork caused by device failure, deletion or operating-system changes. Nothing in these terms limits rights you have under mandatory consumer law.</p>

<h2>9. Governing law</h2>
<p>These terms are governed by the laws of the People's Republic of China, and disputes are subject to the courts at our place of business. Nothing in these terms limits any mandatory consumer rights you have under applicable law.</p>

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
<p class="lead">Something not working, or a question about the app? Write to us and we will get back to you, usually within two business days.</p>

<p class="contact-block"><a href="mailto:{{CONTACT_EMAIL}}?subject={{BRAND}}%20support">{{CONTACT_EMAIL}}</a></p>
<p class="meta">If you can, include your device model, iOS version, and the app version.</p>

<h2>Common questions</h2>

<h3>How do I restore a purchase?</h3>
<p>Open {{BRAND}} and tap "Restore Purchases" on the membership screen. It recovers purchases made with the same Apple Account or Google Play account. If nothing is restored, check that you are signed in to the same store account you used to buy.</p>

<h3>How do I cancel a subscription?</h3>
<p>Subscriptions are managed by the store, not by us. On iPhone/iPad: open Settings → your Apple Account → Subscriptions, choose {{BRAND}}, then cancel. On Android: open Google Play → Payments &amp; subscriptions → Subscriptions, choose {{BRAND}}, then cancel. Your access continues until the end of the current period.</p>

<h3>Where are my paintings stored?</h3>
<p>On your device. Removing the app removes them too, so please keep that in mind before uninstalling.</p>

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
    description: '{{BRAND_ZH}} 是一款在 iPad 和 iPhone 上给 3D 模型上色的应用，支持 Apple Pencil，用手指也能涂。',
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
<p>你的作品、绘制过程、导入的模型和应用设置都保存在你的设备上。使用 {{BRAND_ZH}} 不需要注册账号。</p>

<h2>二、我们不收集的信息</h2>
<p>使用应用不需要提供姓名、邮箱、手机号、通讯录、相册或精确位置。当前版本不含账号系统、云同步或崩溃统计。</p>

<h2>三、购买</h2>
<p>{{BRAND_ZH}}提供可选的月度 / 年度自动续订订阅和终身买断。购买确认后由 Apple 账户或 Google Play 账户扣款；订阅会在当前周期结束前 24 小时未取消时自动续订。你可以在商店账户设置中管理或取消订阅，应用内「恢复购买」可找回同一商店账户下的购买。我们使用匿名 App User ID 和 RevenueCat 管理购买状态；购买标识与交易记录由 RevenueCat 代我们处理，我们不会收到你的支付卡信息。</p>

<h2>四、广告</h2>
<p>在部分国家/地区，{{BRAND_ZH}} 通过 Google AdMob 提供激励视频广告，用于解锁部分「广告档」内容；中国大陆地区不展示广告，也不请求「跨 App 追踪」授权（ATT）或收集广告标识符。展示广告前我们会通过同意弹窗（UMP）征求你的同意；在 iOS 上还会先展示自家说明，再请求 ATT 授权。若你允许追踪，Google AdMob 及其合作方可能使用设备标识符与广告数据来投放和衡量个性化广告；若你拒绝，仍可能看到非个性化广告。你可以在 iOS「设置 → 隐私与安全性 → 跟踪」中随时更改。会员（PRO）不展示广告。</p>

<h2>五、儿童隐私</h2>
<p>{{BRAND_ZH}} 不面向儿童。我们不会在明知的情况下收集未满 14 周岁儿童的个人信息。</p>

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

<h2>三、购买</h2>
<p>{{BRAND_ZH}}提供可选的月度 / 年度自动续订订阅和终身买断。购买确认后由 Apple 账户或 Google Play 账户扣款；订阅会在当前周期结束前 24 小时未取消时自动续订，你可以在商店账户设置中管理或取消订阅。应用内「恢复购买」可找回同一商店账户下的购买。如需退款，通过 App Store 购买的请联系 Apple 支持，通过 Google Play 购买的请联系 Google Play 支持；退款由商店处理，我们不直接退款。</p>

<h2>四、广告</h2>
<p>在部分国家/地区，{{BRAND_ZH}} 会通过 Google AdMob 展示激励视频广告，以解锁部分内容（中国大陆地区不展示广告）。广告由第三方广告服务提供，具体内容由其自行负责；你可以在应用内同意弹窗及设备隐私设置中选择是否允许广告追踪。会员（PRO）不展示广告。</p>

<h2>五、使用规范</h2>
<p>不得使用 {{BRAND_ZH}} 创作、存储或分享违法、侵权、仇恨或涉及对未成年人性剥削的内容，不得干扰应用的正常运行或安全机制。</p>

<h2>六、知识产权</h2>
<p>{{BRAND_ZH}}、内置模型、官方涂装、界面与商标归我们或我们的许可方所有。第三方组件依其各自许可使用。</p>

<h2>七、服务变更</h2>
<p>我们可能增加、调整或下线功能，并更新本条款。若变更实质影响你的权利，我们会在应用内或本页提前公告。变更后继续使用视为接受。</p>

<h2>八、免责与责任限制</h2>
<p>应用按「现状」提供。在法律允许的范围内，我们不对间接损失或后果性损失负责，也不对因设备故障、误删或系统升级导致的作品丢失负责。本条款不限制你依强制性消费者保护法享有的权利。</p>

<h2>九、适用法律</h2>
<p>本条款适用中华人民共和国法律，争议由我们营业所在地有管辖权的人民法院管辖。本条款不限制你依适用法律享有的强制性消费者权利。</p>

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
<p class="lead">遇到问题，或想反馈建议？写信给我们，通常两个工作日内回复。</p>

<p class="contact-block"><a href="mailto:{{CONTACT_EMAIL}}?subject={{BRAND_ZH}}%20%E6%94%AF%E6%8C%81">{{CONTACT_EMAIL}}</a></p>
<p class="meta">如果能附上设备型号、系统版本和应用版本号，会更快定位。</p>

<h2>常见问题</h2>

<h3>如何恢复购买？</h3>
<p>打开 {{BRAND_ZH}}，在会员页点「恢复购买」。它会找回同一 Apple 账户或 Google Play 账户下的购买。若没有恢复，请确认登录的是购买时使用的商店账户。</p>

<h3>如何取消订阅？</h3>
<p>订阅由商店管理，不由我们管理。iPhone / iPad：打开「设置」→ 顶部 Apple 账户 →「订阅」→ 选择 {{BRAND_ZH}} → 取消。Android：打开 Google Play →「付款和订阅」→「订阅」→ 选择 {{BRAND_ZH}} → 取消。取消后权益可用到当前周期结束。</p>

<h3>我的作品存在哪里？</h3>
<p>存在你的设备上。删除应用会一并删除，卸载前请留意。</p>

<h3>如何申请删除我的数据？</h3>
<p>写信至 <a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a>，标题注明「数据请求」。由于作品保存在本地，卸载应用即已删除。</p>

<h2>其他</h2>
<p>功能建议与问题反馈也发同一个邮箱。</p>
`,
  },
  /* ------------------------------- ZH-HANT ------------------------------- */
  {
    id: 'home',
    lang: 'zh-Hant',
    path: '/zh-Hant/',
    alt: '/',
    nav: '首頁',
    title: '{{BRAND_ZH_HANT}} — 在 3D 模型表面直接創作',
    description: '{{BRAND_ZH_HANT}} 是一款在 iPad 與 iPhone 上為 3D 模型上色的應用程式，支援 Apple Pencil，也可以用手指塗色。',
    body: `
<p class="eyebrow">iPad · Apple Pencil</p>
<h1>在 3D 模型的表面<br>直接創作。</h1>
<p class="lead">{{BRAND_ZH_HANT}} 把空白的模型變成你自己的作品。轉一轉、拿起筆，顏色直接落在模型表面——不用製作貼圖，也不用開電腦。</p>

<div class="cards">
  <a class="card" href="/zh-Hant/privacy/">
    <span class="card-kicker">合規</span>
    <span class="card-title">隱私權政策</span>
    <span class="card-text">應用程式存了什麼、不收集什麼、怎麼聯絡我們。</span>
  </a>
  <a class="card" href="/zh-Hant/terms/">
    <span class="card-kicker">合規</span>
    <span class="card-title">服務條款</span>
    <span class="card-text">訂閱與內購規則、你的作品歸屬、使用規範。</span>
  </a>
  <a class="card" href="/zh-Hant/support/">
    <span class="card-kicker">說明</span>
    <span class="card-title">支援與聯絡</span>
    <span class="card-text">恢復購買、取消訂閱，或直接問我們。</span>
  </a>
</div>

<h2>目前狀態</h2>
<p>{{BRAND_ZH_HANT}} 開發中。本站是應用程式「合規頁與支援頁」的固定網址，產品頁會隨上線進度補齊。</p>

<h2>聯絡我們</h2>
<p>關於應用程式或本站的任何問題：<a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a>。</p>
`,
  },
  {
    id: 'privacy',
    lang: 'zh-Hant',
    path: '/zh-Hant/privacy/',
    alt: '/privacy/',
    nav: '隱私權政策',
    title: '隱私權政策 — {{BRAND_ZH_HANT}}',
    description: '{{BRAND_ZH_HANT}} 如何收集與處理你的資訊。',
    body: `
<h1>隱私權政策</h1>
<p class="meta">生效日期 {{EFFECTIVE_DATE}} · 最後更新 {{UPDATED_DATE}}</p>
<p class="lead">{{BRAND_ZH_HANT}} 在裝置本地完成創作。本頁說明應用程式會處理哪些資訊、不會處理哪些，以及你有哪些選擇。</p>

<h2>一、儲存在你裝置上的資訊</h2>
<p>你的作品、繪製過程、匯入的模型與應用程式設定都儲存在你的裝置上。使用 {{BRAND_ZH_HANT}} 不需要註冊帳號。</p>

<h2>二、我們不收集的資訊</h2>
<p>使用應用程式不需要提供姓名、電子郵件、電話號碼、通訊錄、相簿或精確位置。目前版本不含帳號系統、雲端同步或崩潰統計。</p>

<h2>三、購買</h2>
<p>{{BRAND_ZH_HANT}}提供可選的月度 / 年度自動續訂訂閱和終身買斷。購買確認後由 Apple 帳號或 Google Play 帳號扣款；訂閱會在當前期間結束前 24 小時未取消時自動續訂。你可以在商店帳號設定中管理或取消訂閱，應用程式內「恢復購買」可找回同一商店帳號下的購買。我們使用匿名 App User ID 和 RevenueCat 管理購買狀態；購買識別與交易紀錄由 RevenueCat 代我們處理，我們不會收到你的支付卡資訊。</p>

<h2>四、廣告</h2>
<p>{{BRAND_ZH_HANT}} 透過 Google AdMob 提供激勵影片廣告，用於解鎖部分「廣告檔」內容。展示前我們會透過同意彈窗（UMP）徵求你的同意；在 iOS 上還會先展示自家說明，再請求「跨 App 追蹤」授權（ATT）。若你允許追蹤，Google AdMob 及其合作夥伴可能使用裝置識別碼與廣告資料來投放及衡量個人化廣告；若你拒絕，仍可能看到非個人化廣告。你可以在 iOS「設定 → 隱私權與安全性 → 追蹤」中隨時變更。會員（PRO）不展示廣告。</p>

<h2>五、兒童隱私</h2>
<p>{{BRAND_ZH_HANT}} 不面向兒童。我們不會在明知的情況下收集未滿 13 歲兒童的個人資料（依當地法律規定為 16 歲者，則為 16 歲）。</p>

<h2>六、你的權利</h2>
<p>依據適用法律（包括但不限於個人資料保護法、GDPR、UK GDPR、CCPA/CPRA 等），你可能有的權利包括查閱、更正、刪除、限制處理、攜帶你的個人資料，或反對特定處理。由於作品只存在你的裝置上，移除應用程式即移除作品。其他請求請寫信至 <a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a>。</p>

<h2>七、保存期限與安全</h2>
<p>我們僅在實現上述目的所必需的期間內保存個人資料，或依法律要求保存。傳輸至服務商的資料使用 HTTPS 加密。</p>

<h2>八、政策變更</h2>
<p>政策更新時，我們會修改本頁頂部的日期。重大變更會在生效前透過應用程式內或本頁公告。</p>

<h2>九、聯絡方式</h2>
<p>{{LEGAL_NAME_ZH}}（{{ENTITY_NOTE_ZH_HANT}}）<br><a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a></p>
`,
  },
  {
    id: 'terms',
    lang: 'zh-Hant',
    path: '/zh-Hant/terms/',
    alt: '/terms/',
    nav: '服務條款',
    title: '服務條款 — {{BRAND_ZH_HANT}}',
    description: '使用 {{BRAND_ZH_HANT}} 時適用的條款。',
    body: `
<h1>服務條款</h1>
<p class="meta">生效日期 {{EFFECTIVE_DATE}} · 最後更新 {{UPDATED_DATE}}</p>
<p class="lead">本條款適用於你下載與使用 {{BRAND_ZH_HANT}}。開始使用即表示你同意本條款；如不同意，請停止使用。</p>

<h2>一、使用授權</h2>
<p>我們授予你一項個人的、不可轉讓、非專屬的授權，允許你在自己擁有或控制的 Apple 裝置上使用 {{BRAND_ZH_HANT}}，具體以 App Store 服務條款為準。你不得轉售、再分發、反向工程應用程式，或擷取應用程式內建的 3D 模型、官方塗裝及其他素材。</p>

<h2>二、你的作品</h2>
<p>你用 {{BRAND_ZH_HANT}} 創作的作品，權利歸你。我們不主張對你作品的所有權，也不會將其用於自身用途。你需自行確保作品不侵犯他人權利。</p>

<h2>三、購買</h2>
<p>{{BRAND_ZH_HANT}}提供可選的月度 / 年度自動續訂訂閱和終身買斷。購買確認後由 Apple 帳號或 Google Play 帳號扣款；訂閱會在當前期間結束前 24 小時未取消時自動續訂，你可以在商店帳號設定中管理或取消訂閱。應用程式內「恢復購買」可找回同一商店帳號下的購買。如需退款，透過 App Store 購買的請聯絡 Apple 支援，透過 Google Play 購買的請聯絡 Google Play 支援；退款由商店處理，我們不直接退款。</p>

<h2>四、廣告</h2>
<p>{{BRAND_ZH_HANT}} 會透過 Google AdMob 展示激勵影片廣告，以解鎖部分內容。廣告由第三方廣告服務提供，具體內容由其自行負責；你可以在應用程式內同意彈窗及裝置隱私設定中選擇是否允許廣告追蹤。會員（PRO）不展示廣告。</p>

<h2>五、使用規範</h2>
<p>不得使用 {{BRAND_ZH_HANT}} 創作、儲存或分享違法、侵權、仇恨或涉及對未成年人性剝削的內容，也不得干擾應用程式的正常運作或安全機制。</p>

<h2>六、智慧財產權</h2>
<p>{{BRAND_ZH_HANT}}、內建模型、官方塗裝、介面與商標歸我們或我們的授權方所有。第三方元件依其各自授權使用。</p>

<h2>七、服務變更</h2>
<p>我們可能增加、調整或下線功能，並更新本條款。若變更實質影響你的權利，我們會在應用程式內或本頁提前公告。變更後繼續使用視為接受。</p>

<h2>八、免責與責任限制</h2>
<p>應用程式依「現況」提供。在法律允許的範圍內，我們不對間接或後果性損失負責，也不對因裝置故障、誤刪或系統升級導致的作品遺失負責。本條款不限制你依強制性消費者保護法享有的權利。</p>

<h2>九、適用法律</h2>
<p>本條款適用中華人民共和國法律，爭議由我們營業所在地有管轄權的人民法院管轄。本條款不限制你依適用法律享有的強制性消費者權利。</p>

<h2>十、聯絡方式</h2>
<p>{{LEGAL_NAME_ZH}}（{{ENTITY_NOTE_ZH_HANT}}）<br><a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a></p>
`,
  },
  {
    id: 'support',
    lang: 'zh-Hant',
    path: '/zh-Hant/support/',
    alt: '/support/',
    nav: '支援與聯絡',
    title: '支援與聯絡 — {{BRAND_ZH_HANT}}',
    description: '取得 {{BRAND_ZH_HANT}} 的說明。',
    body: `
<h1>支援與聯絡</h1>
<p class="lead">遇到問題，或想回饋建議？寫信給我們，通常兩個工作天內回覆。</p>

<p class="contact-block"><a href="mailto:{{CONTACT_EMAIL}}?subject={{BRAND_ZH_HANT}}%20%E6%94%AF%E6%8F%B4">{{CONTACT_EMAIL}}</a></p>
<p class="meta">如果能附上裝置型號、系統版本與應用程式版本號，會更快定位。</p>

<h2>常見問題</h2>

<h3>如何恢復購買？</h3>
<p>開啟 {{BRAND_ZH_HANT}}，在會員頁點「恢復購買」。它會找回同一 Apple 帳號或 Google Play 帳號下的購買。若沒有恢復，請確認登入的是購買時使用的同一商店帳號。</p>

<h3>如何取消訂閱？</h3>
<p>訂閱由商店管理，而非由我們管理。iPhone/iPad：開啟「設定」→ 你的 Apple 帳號 →「訂閱」，選擇 {{BRAND_ZH_HANT}} 後取消。Android：開啟 Google Play →「付款與訂閱」→「訂閱」，選擇 {{BRAND_ZH_HANT}} 後取消。</p>

<h3>我的作品存在哪裡？</h3>
<p>存在你的裝置上。移除應用程式會一併移除，解除安裝前請留意。</p>

<h3>如何申請刪除我的資料？</h3>
<p>寫信至 <a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a>，標題註明「資料請求」。由於作品保存在本機，移除應用程式即已刪除。</p>

<h2>其他</h2>
<p>功能建議與問題回報也寄到同一個信箱。</p>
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
  'zh-Hant': {
    title: '頁面不存在 — {{BRAND_ZH_HANT}}',
    body: `<h1>頁面不存在</h1><p class="lead">這個地址沒有內容，回<a href="/zh-Hant/">首頁</a>看看。</p>`,
  },
};
