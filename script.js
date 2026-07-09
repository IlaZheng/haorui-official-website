const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const isEnglish = document.documentElement.lang.toLowerCase().startsWith('en');
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const languageTargetPage = currentPage;
const languageTargetSearch = window.location.search;
const assetPrefix = isEnglish ? '../' : '';

const oldLanguageNav = document.querySelector('.language-nav');
if (oldLanguageNav) oldLanguageNav.remove();
const languageSwitch = document.querySelector('.language-switch-link') || document.createElement('a');
languageSwitch.className = 'language-switch-link';
languageSwitch.href = isEnglish ? `../${languageTargetPage}${languageTargetSearch}` : `en/${languageTargetPage}${languageTargetSearch}`;
languageSwitch.textContent = isEnglish ? '中文' : 'EN';
languageSwitch.setAttribute('aria-label', isEnglish ? '切换至中文' : 'Switch to English');
if (!languageSwitch.isConnected) document.querySelector('.desktop-nav')?.appendChild(languageSwitch);
languageSwitch.addEventListener('click', () => localStorage.setItem('haorui-language', isEnglish ? 'zh-CN' : 'en'));
if (!document.querySelector('link[hreflang="zh-CN"]')) {
  const alternateZh = document.createElement('link');
  alternateZh.rel = 'alternate';
  alternateZh.hreflang = 'zh-CN';
  alternateZh.href = isEnglish ? `../${languageTargetPage}${languageTargetSearch}` : `${languageTargetPage}${languageTargetSearch}`;
  document.head.appendChild(alternateZh);
}
if (!document.querySelector('link[hreflang="en"]')) {
  const alternateEn = document.createElement('link');
  alternateEn.rel = 'alternate';
  alternateEn.hreflang = 'en';
  alternateEn.href = isEnglish ? `${languageTargetPage}${languageTargetSearch}` : `en/${languageTargetPage}${languageTargetSearch}`;
  document.head.appendChild(alternateEn);
}

const favicon = document.createElement('link');
favicon.rel = 'icon';
favicon.type = 'image/png';
favicon.href = `${assetPrefix}assets/haorui-moto-mark.png`;
document.head.appendChild(favicon);

const globalInquiry = `
  <section class="global-inquiry" aria-label="获取报价">
    <div class="inquiry-pitch">
      <div class="section-label light">START A PROJECT</div>
      <h2>把需求发给我们，<br><em>下一步会更清楚。</em></h2>
      <p>无论是现有产品选型，还是 OEM / ODM 合作，请告诉我们车型、数量、目标市场或产品图片。</p>
      <div class="inquiry-points">
        <span><i>01</i> 国内与海外采购</span>
        <span><i>02</i> 后视镜及机车部件</span>
        <span><i>03</i> 通常 1 个工作日内回复</span>
      </div>
      <a href="mailto:qiaoyin392@gmail.com" class="inquiry-email">qiaoyin392@gmail.com <b>↗</b></a>
    </div>
    <form class="inquiry-form global-inquiry-form">
      <div class="form-title"><span>询盘表单</span><small>INQUIRY FORM</small></div>
      <label>您的称呼<input type="text" name="name" placeholder="姓名 / 公司名" required></label>
      <label>联系邮箱<input type="email" name="email" placeholder="name@company.com" required></label>
      <label>采购需求<select name="need"><option value="">请选择需求类型</option><option>现有产品采购</option><option>OEM / ODM 定制</option><option>索取产品目录</option><option>其他合作</option></select></label>
      <label>需求描述<textarea name="message" rows="4" placeholder="车型、数量、目标市场或其他要求"></textarea></label>
      <button class="btn btn-primary" type="submit">发送询盘 <span>→</span></button>
    </form>
  </section>`;

const globalFooter = `
  <footer class="global-footer">
    <div class="footer-intro">
      <a class="brand" href="index.html" aria-label="HAORUI MOTO 首页"><span></span></a>
      <p>专注摩托车后视镜及相关机车部件，服务国内与海外采购合作。</p>
      <div class="footer-socials">
        <button type="button" data-copy-wechat-footer title="点击复制微信号 Q458625726"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.3 4.2c-4.1 0-7.4 2.6-7.4 5.8 0 1.8 1 3.4 2.7 4.5l-.7 2.3 2.7-1.3c.8.2 1.7.4 2.7.4h.5a5.9 5.9 0 0 1-.4-2.1c0-3.5 3.2-6.3 7.2-6.3h.5c-1.1-2-4.1-3.3-7.8-3.3Z"/><path d="M22.1 13.8c0-2.8-2.7-5.1-6-5.1s-6 2.3-6 5.1 2.7 5.1 6 5.1c.7 0 1.4-.1 2-.3l2.2 1.1-.5-1.9c1.4-.9 2.3-2.3 2.3-4Z"/></svg><span>WECHAT</span></button>
        <span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m5 20 1.1-3.3A8.8 8.8 0 0 1 3 10c0-5 4-9 9-9s9 4 9 9-4 9-9 9a9 9 0 0 1-4.1-1Z"/><path d="M9 7.8c.5 3.6 3.1 6.2 6.7 6.8l1.2-1.6-2.2-1-1 1c-1.4-.6-2.5-1.6-3.1-3l1-1.1-1-2Z"/></svg>WHATSAPP</span>
        <span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.2M12 17v-4c0-1.8 1.2-3 2.8-3 1.7 0 2.7 1.1 2.7 3v4M12 10v7"/></svg>LINKEDIN</span>
        <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 4 14 16M19 4 5 20"/></svg>X</span>
      </div>
    </div>
    <div class="footer-column"><h3>网站导航</h3><a href="index.html">网站首页</a><a href="about.html">关于我们</a><a href="products.html">产品中心</a><a href="news.html">新闻中心</a><a href="contact.html">联系我们</a></div>
    <div class="footer-column"><h3>产品分类</h3><a href="products.html#mirror">后视镜</a><a href="products.html#custom">改装后视镜</a><a href="products.html#handle">手柄</a><a href="products.html#more">更多产品</a></div>
    <div class="footer-column footer-contact"><h3>联系昊瑞</h3><a href="tel:+8613967759158">+86 139 6775 9158</a><a href="mailto:qiaoyin392@gmail.com">qiaoyin392@gmail.com</a><p>微信：Q458625726</p><p>浙江省温州市平阳县滨海新区<br>新滨路 139–149 号</p></div>
    <div class="footer-legal"><span>© 2026 温州市昊瑞机车部件有限公司</span><span>镜见品质，行稳致远。</span><span>浙ICP备案号待补充</span></div>
  </footer>`;

const englishInquiry = `
  <section class="global-inquiry" aria-label="Request a quote">
    <div class="inquiry-pitch">
      <div class="section-label light">START A PROJECT</div>
      <h2>Tell us what you need.<br><em>We will clarify the next step.</em></h2>
      <p>For product sourcing or OEM / ODM projects, share the motorcycle model, quantity, target market or reference images.</p>
      <div class="inquiry-points"><span><i>01</i> Domestic and international sourcing</span><span><i>02</i> Mirrors and motorcycle parts</span><span><i>03</i> Reply within one business day</span></div>
      <a href="mailto:qiaoyin392@gmail.com" class="inquiry-email">qiaoyin392@gmail.com <b>↗</b></a>
    </div>
    <form class="inquiry-form global-inquiry-form">
      <div class="form-title"><span>Send an Inquiry</span><small>INQUIRY FORM</small></div>
      <label>Your Name<input type="text" name="name" placeholder="Name / Company" required></label>
      <label>Email<input type="email" name="email" placeholder="name@company.com" required></label>
      <label>Requirement<select name="need"><option value="">Select a requirement</option><option>Existing products</option><option>OEM / ODM</option><option>Product catalog</option><option>Other cooperation</option></select></label>
      <label>Project Details<textarea name="message" rows="4" placeholder="Model, quantity, market or other requirements"></textarea></label>
      <button class="btn btn-primary" type="submit">Send Inquiry <span>→</span></button>
    </form>
  </section>`;

const englishFooter = `
  <footer class="global-footer">
    <div class="footer-intro">
      <a class="brand" href="index.html" aria-label="HAORUI MOTO Home"><span></span></a>
      <p>Motorcycle rearview mirrors and related parts for domestic and international sourcing.</p>
      <div class="footer-socials">
        <button type="button" data-copy-wechat-footer title="Copy WeChat ID Q458625726"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.3 4.2c-4.1 0-7.4 2.6-7.4 5.8 0 1.8 1 3.4 2.7 4.5l-.7 2.3 2.7-1.3c.8.2 1.7.4 2.7.4h.5a5.9 5.9 0 0 1-.4-2.1c0-3.5 3.2-6.3 7.2-6.3h.5c-1.1-2-4.1-3.3-7.8-3.3Z"/><path d="M22.1 13.8c0-2.8-2.7-5.1-6-5.1s-6 2.3-6 5.1 2.7 5.1 6 5.1c.7 0 1.4-.1 2-.3l2.2 1.1-.5-1.9c1.4-.9 2.3-2.3 2.3-4Z"/></svg><span>WECHAT</span></button>
        <span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m5 20 1.1-3.3A8.8 8.8 0 0 1 3 10c0-5 4-9 9-9s9 4 9 9-4 9-9 9a9 9 0 0 1-4.1-1Z"/><path d="M9 7.8c.5 3.6 3.1 6.2 6.7 6.8l1.2-1.6-2.2-1-1 1c-1.4-.6-2.5-1.6-3.1-3l1-1.1-1-2Z"/></svg>WHATSAPP</span>
        <span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.2M12 17v-4c0-1.8 1.2-3 2.8-3 1.7 0 2.7 1.1 2.7 3v4M12 10v7"/></svg>LINKEDIN</span>
        <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 4 14 16M19 4 5 20"/></svg>X</span>
      </div>
    </div>
    <div class="footer-column"><h3>Navigation</h3><a href="index.html">Home</a><a href="about.html">About Us</a><a href="products.html">Products</a><a href="news.html">News</a><a href="contact.html">Contact</a></div>
    <div class="footer-column"><h3>Products</h3><a href="products.html#mirror">Rearview Mirrors</a><a href="products.html#custom">Custom Mirrors</a><a href="products.html#handle">Handles</a><a href="products.html#more">More Products</a></div>
    <div class="footer-column footer-contact"><h3>Contact Haorui</h3><a href="tel:+8613967759158">+86 139 6775 9158</a><a href="mailto:qiaoyin392@gmail.com">qiaoyin392@gmail.com</a><p>WeChat: Q458625726</p><p>139–149 Xinbin Road, Binhai New Area,<br>Pingyang, Wenzhou, Zhejiang, China</p></div>
    <div class="footer-legal"><span>© 2026 Wenzhou Haorui Motorcycle Parts Co., Ltd.</span><span>Clear Vision. Reliable Manufacturing.</span><span>All rights reserved.</span></div>
  </footer>`;

const renderedInquiry = isEnglish ? englishInquiry : globalInquiry;
const renderedFooter = isEnglish ? englishFooter : globalFooter;

if (!document.querySelector('.contact') && !document.body.classList.contains('contact-page')) {
  document.body.insertAdjacentHTML('beforeend', renderedInquiry);
}
const oldFooter = document.querySelector('footer');
if (oldFooter) oldFooter.remove();
document.body.insertAdjacentHTML('beforeend', renderedFooter);
document.body.insertAdjacentHTML('beforeend', `<div class="wechat-copy-toast" role="status">${isEnglish ? 'WeChat ID copied. Open WeChat to add us.' : '微信号已复制，请打开微信搜索添加'}</div>`);

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const input = document.createElement('textarea');
    input.value = text;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    input.remove();
  }
};

const wechatCopyButton = document.querySelector('[data-copy-wechat-footer]');
wechatCopyButton.addEventListener('pointerenter', () => {
  if (!wechatCopyButton.dataset.copied) wechatCopyButton.querySelector('span').textContent = isEnglish ? 'COPY ID' : '复制微信号';
});
wechatCopyButton.addEventListener('pointerleave', () => {
  if (!wechatCopyButton.dataset.copied) wechatCopyButton.querySelector('span').textContent = 'WECHAT';
});
wechatCopyButton.addEventListener('click', async (event) => {
  const button = event.currentTarget;
  const label = button.querySelector('span');
  await copyText('Q458625726');
  const notice = document.querySelector('.wechat-copy-toast');
  button.dataset.copied = 'true';
  label.textContent = isEnglish ? 'COPIED' : '已复制';
  notice.classList.add('is-visible');
  window.setTimeout(() => {
    delete button.dataset.copied;
    label.textContent = 'WECHAT';
    notice.classList.remove('is-visible');
  }, 2600);
});

// Multi-page transition: soften full page navigation without slowing down actions.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const prefetchedPages = new Set();

document.addEventListener('pointerover', (event) => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const url = new URL(link.href, window.location.href);
  const isLocalPage = url.protocol === window.location.protocol &&
    url.host === window.location.host &&
    url.pathname.endsWith('.html');
  if (!isLocalPage || url.pathname === window.location.pathname || prefetchedPages.has(url.href)) return;
  const preload = document.createElement('link');
  preload.rel = 'prefetch';
  preload.href = url.href;
  document.head.appendChild(preload);
  prefetchedPages.add(url.href);
});

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || reduceMotion || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      link.target || link.hasAttribute('download') || link.classList.contains('is-disabled')) return;

  const url = new URL(link.href, window.location.href);
  const sameDocument = url.pathname === window.location.pathname;
  const isLocalPage = url.protocol === window.location.protocol &&
    url.host === window.location.host &&
    url.pathname.endsWith('.html');

  if (!isLocalPage || sameDocument) return;
  event.preventDefault();
  document.body.classList.add('page-leaving');
  window.setTimeout(() => {
    window.location.href = url.href;
  }, 260);
});

window.addEventListener('pageshow', () => {
  document.body.classList.remove('page-leaving');
});

toggle.addEventListener('click', () => {
  const open = header.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.desktop-nav a:not(.is-disabled)').forEach((link) => {
  link.addEventListener('click', () => {
    header.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.submenu-toggle, .language-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    if (window.innerWidth > 900) return;
    const item = trigger.closest('.nav-item');
    const open = item.classList.toggle('submenu-open');
    trigger.setAttribute('aria-expanded', String(open));
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .about-page main > section, .product-detail-page main > section:not(.detail-hero)').forEach((el, index) => {
  el.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  observer.observe(el);
});

if (document.body.classList.contains('about-page') && !reduceMotion) {
  document.addEventListener('pointermove', (event) => {
    document.body.style.setProperty('--pointer-x', `${event.clientX}px`);
    document.body.style.setProperty('--pointer-y', `${event.clientY}px`);
  });

  const progressLinks = document.querySelectorAll('.about-progress a');
  const aboutSections = document.querySelectorAll('#company, #factory, #certifications');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      progressLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-35% 0px -50%', threshold: 0 });
  aboutSections.forEach((section) => sectionObserver.observe(section));
}

document.querySelectorAll('.count-up').forEach((counter) => {
  const target = Number(counter.dataset.count);
  if (reduceMotion) {
    counter.textContent = target.toLocaleString('en-US');
    return;
  }
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const duration = 720;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.round(target * eased).toLocaleString('en-US');
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObserver.unobserve(counter);
    });
  }, { threshold: 0.6 });
  countObserver.observe(counter);
});

const toast = document.querySelector('.toast');
document.querySelectorAll('.inquiry-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(isEnglish ? `Website Inquiry | ${data.get('name') || 'Prospective Customer'}` : `官网询盘｜${data.get('name') || '潜在客户'}`);
    const body = encodeURIComponent(
      `${isEnglish ? 'Name / Company' : '称呼 / 公司'}：${data.get('name') || ''}\n` +
      `${isEnglish ? 'Email' : '联系邮箱'}：${data.get('email') || ''}\n` +
      `${isEnglish ? 'Requirement' : '采购需求'}：${data.get('need') || ''}\n\n` +
      `${isEnglish ? 'Project Details' : '需求描述'}：\n${data.get('message') || ''}`
    );
    window.location.href = `mailto:qiaoyin392@gmail.com?subject=${subject}&body=${body}`;
    if (toast) {
      toast.classList.add('show');
      toast.textContent = isEnglish ? 'Your email application has opened. Please confirm sending.' : '已为您打开邮件客户端，请确认发送询盘。';
      window.setTimeout(() => toast.classList.remove('show'), 3200);
    }
  });
});

const contactWechatButton = document.querySelector('[data-contact-copy-wechat]');
if (contactWechatButton) {
  contactWechatButton.addEventListener('click', async () => {
    await copyText('Q458625726');
    const feedback = contactWechatButton.querySelector('strong');
    feedback.textContent = isEnglish ? 'Copied' : '已复制';
    if (toast) {
      toast.classList.add('show');
      window.setTimeout(() => toast.classList.remove('show'), 2200);
    }
    window.setTimeout(() => { feedback.textContent = isEnglish ? 'Copy' : '复制'; }, 2200);
  });
}
