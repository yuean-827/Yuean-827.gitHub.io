/* ================= 移动端菜单 ================= */
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.textContent = isOpen ? '✕' : '☰';
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.textContent = '☰';
  });
});

/* ================= 滚动时高亮当前导航 ================= */
const navLinks = [...mainNav.querySelectorAll('a')];
const sections = navLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach(section => navObserver.observe(section));

/* ================= 作品数量自动统计 ================= */
const realCards = document.querySelectorAll('.work-card:not(.placeholder)');
const statWorks = document.getElementById('statWorks');
if (statWorks) statWorks.textContent = String(realCards.length);

/* ================= 图片点击放大 ================= */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.cover img').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.dataset.large || img.src;
    lightboxImg.alt = img.alt || '作品大图';
    lightbox.hidden = false;
  });
});

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = '';
}
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

/* ================= 留言板（本地存储演示版） ================= */
const STORAGE_KEY = 'fanworks_guestbook';
const guestForm = document.getElementById('guestForm');
const messageList = document.getElementById('messageList');

function loadMessages() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

function saveMessages(messages) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
}

function renderMessages() {
  const messages = loadMessages();
  if (messages.length === 0) return; // 保留 HTML 中的示例占位
  messageList.innerHTML = messages.slice().reverse().map(msg => `
    <div class="message">
      <div class="avatar">💬</div>
      <div class="message-body">
        <div class="message-top"><strong></strong><span class="time"></span></div>
        <p></p>
      </div>
    </div>
  `).join('');
  // 用 DOM API 填充，避免把用户输入当 HTML 解析
  const items = messageList.querySelectorAll('.message');
  messages.slice().reverse().forEach((msg, i) => {
    const item = items[i];
    item.querySelector('strong').textContent = msg.name;
    item.querySelector('.time').textContent = msg.date;
    item.querySelector('p').textContent = msg.text;
  });
}

guestForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('guestName').value.trim();
  const text = document.getElementById('guestText').value.trim();
  if (!name || !text) return;
  const messages = loadMessages();
  messages.push({
    name,
    text,
    date: new Date().toLocaleDateString('zh-CN')
  });
  saveMessages(messages);
  renderMessages();
  guestForm.reset();
});

renderMessages();

/* ================= 区块入场动画 ================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.theme-head, .work-card, .section-head').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});
