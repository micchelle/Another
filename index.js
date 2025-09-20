// theme toggle (persist in localStorage)
if(theme === 'dark'){
document.documentElement.setAttribute('data-theme','dark');
themeToggle.setAttribute('aria-pressed','true');
themeLabel.textContent = 'Dark';
} else {
document.documentElement.removeAttribute('data-theme');
themeToggle.setAttribute('aria-pressed','false');
themeLabel.textContent = 'Light';
}
localStorage.setItem('site-theme', theme);



// initialize theme based on saved or prefers-color-scheme
const saved = localStorage.getItem('site-theme');
if(saved){
setTheme(saved);
} else {
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
setTheme(prefersDark ? 'dark' : 'light');
}


themeToggle.addEventListener('click', () => {
const current = localStorage.getItem('site-theme') === 'dark' ? 'dark' : 'light';
setTheme(current === 'dark' ? 'light' : 'dark');
});


// fade-in on load + stagger
window.addEventListener('load', () => {
const items = document.querySelectorAll('.fade-in');
items.forEach((el, i) => {
setTimeout(() => el.classList.add('visible'), 120 * i);
});
});


// optional: reveal on scroll for longer pages
if('IntersectionObserver' in window){
const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if(entry.isIntersecting){
entry.target.classList.add('visible');
observer.unobserve(entry.target);
}
});
}, {threshold:0.12});


document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}


// keyboard accessibility: allow Enter on ghost details to focus action
document.querySelectorAll('.btn.ghost').forEach(btn => {
btn.setAttribute('tabindex', '0');
btn.addEventListener('keyup', (e) => { if(e.key === 'Enter') btn.click(); });
});


// lightweight image placeholder fix: ensure thumb backgrounds are visible on load
window.addEventListener('DOMContentLoaded', () => {
document.querySelectorAll('.thumb').forEach(div => {
const img = new Image();
const bg = div.style.backgroundImage.replace(/url\((['"])?|\1\)/g, '');
img.src = bg;
});
});