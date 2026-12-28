const root = document.documentElement;
const language = document.getElementById("lang");
const theme = document.getElementById("theme");
const nav = document.querySelector("nav");
const menu = Array.from(nav.querySelectorAll("a"));
const sections = menu.map(link => document.querySelector(link.hash));

function remember(key,value) {
  try { localStorage.setItem(key,value); } catch {}
}
function syncLabels() {
  const zh = root.lang === "zh-CN";
  const dark = root.dataset.theme === "dark";
  theme.setAttribute("aria-label", zh ? "深色模式" : "Dark mode");
  theme.setAttribute("aria-pressed",String(dark));
  theme.title = zh ? (dark ? "切换为浅色" : "切换为深色") : (dark ? "Light mode" : "Dark mode");
  language.setAttribute("aria-label",zh ? "Switch to English" : "切换为中文");
  nav.setAttribute("aria-label",zh ? "页内导航" : "Sections");
  document.querySelector('meta[name="theme-color"]').content = dark ? "#11211f" : "#fbfbf8";
  document.title = zh ? "郑承跃 · Chengyue Zheng" : "Chengyue Zheng · 郑承跃";
}
function highlight() {
  const marker = document.querySelector('header').offsetHeight + 56;
  let current = 0;
  sections.forEach((section,i) => {
    if (section.getBoundingClientRect().top <= marker) current=i;
  });
  if (window.scrollY>50 && window.innerHeight+window.scrollY>=root.scrollHeight-3) current=sections.length-1;
  menu.forEach((a,i) => {
    if (i===current) a.setAttribute("aria-current","location");
    else a.removeAttribute("aria-current");
  });
}
language.addEventListener("click", () => {
  const zh = root.lang === 'en';
  root.lang = zh ? "zh-CN" : "en";
  remember("cz-language",zh ? "zh" : "en");
  syncLabels();
  highlight();
});
theme.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  remember("cz-theme",root.dataset.theme);
  syncLabels();
});
window.addEventListener("scroll",highlight,{passive:true});
window.addEventListener("resize",highlight);
window.addEventListener("load",highlight);
document.querySelector("details").addEventListener("toggle",highlight);
syncLabels();
highlight();
