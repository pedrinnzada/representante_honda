// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), 60);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

// Force hero reveals
window.addEventListener('load', () => {
  document.querySelectorAll('#hero .reveal, #hero .reveal-right').forEach(el => {
    el.classList.add('visible');
  });
});

// ===== HEADER SCROLL =====
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE MENU =====
let menuOpen = false;
function toggleMobile() {
  menuOpen = !menuOpen;
  const menu = document.getElementById('mobileMenu');
  const ham = document.getElementById('hamburger');
  menu.style.display = menuOpen ? 'flex' : 'none';
  setTimeout(() => menu.classList.toggle('open', menuOpen), 10);
  ham.classList.toggle('active', menuOpen);
  document.body.style.overflow = menuOpen ? 'hidden' : '';
}
function closeMobile() { if (menuOpen) toggleMobile(); }

// ===== CAROUSEL =====
let current = 0;
const perView = window.innerWidth <= 768 ? 1 : 3;
const total = document.querySelectorAll('.depoimento-card').length;
const maxIndex = Math.ceil(total / perView) - 1;

function initDots() {
  const dots = document.getElementById('carouselDots');
  dots.innerHTML = '';
  for (let i = 0; i <= maxIndex; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goTo(i);
    dots.appendChild(d);
  }
}
function updateCarousel() {
  const pv = window.innerWidth <= 768 ? 1 : 3;
  const offset = current * (100 / pv);
  document.getElementById('carouselTrack').style.transform = `translateX(-${offset}%)`;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
}
function carouselNext() {
  current = current >= maxIndex ? 0 : current + 1;
  updateCarousel();
}
function carouselPrev() {
  current = current <= 0 ? maxIndex : current - 1;
  updateCarousel();
}
function goTo(i) { current = i; updateCarousel(); }

initDots();
setInterval(carouselNext, 5000);
window.addEventListener('resize', () => { current = 0; updateCarousel(); });

// ===== CHAT =====
let chatOpen = false;
function toggleChat() {
  chatOpen = !chatOpen;
  document.getElementById('chatBubble').classList.toggle('open', chatOpen);
  document.getElementById('chatTrigger').classList.toggle('active', chatOpen);
  document.querySelector('.chat-notification').style.display = chatOpen ? 'none' : 'flex';
}
const answers = {
  contratar: 'Para contratar, entre em contato via WhatsApp ou preencha o formulário de contato. Responderei em até 24 horas com uma proposta personalizada.',
  representacao: 'A representação comercial Honda consiste em intermediar negócios, apresentar produtos e soluções Honda para empresas e clientes, garantindo o melhor atendimento e condições.',
  contato: 'Você pode me contatar pelo WhatsApp (31) 99999-9999, pelo e-mail Paulo@honda.com ou pelo formulário nesta página.'
};
function showAnswer(key) {
  document.getElementById('chatOptions').style.display = 'none';
  const a = document.getElementById('chatAnswer');
  a.textContent = answers[key];
  a.style.display = 'block';
  document.getElementById('chatBack').style.display = 'block';
}
function showOptions() {
  document.getElementById('chatOptions').style.display = 'flex';
  document.getElementById('chatAnswer').style.display = 'none';
  document.getElementById('chatBack').style.display = 'none';
}

// ===== FORM =====
function submitForm() {
  const name = document.getElementById('fname').value;
  const phone = document.getElementById('fphone').value;
  const email = document.getElementById('femail').value;
  const msg = document.getElementById('fmsg').value;
  if (!name || !phone || !msg) { alert('Por favor, preencha os campos obrigatórios.'); return; }
  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
}

// ===== SMOOTH NAV =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
