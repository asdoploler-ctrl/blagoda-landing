// Slider

const viewport = document.getElementById('viewport');
const track = document.getElementById('track');
const slides = track.querySelectorAll('.slide');

function go(dir) {
    const slideWidth = slides[0].offsetWidth + 16; // 16 = gap
    viewport.scrollBy({ left: dir * slideWidth, behavior: 'smooth' });
}

// Nav

const nav = document.querySelector('#nav');
const navBtn = document.querySelector('#nav-btn');
const navBtnImg = document.querySelector('#nav-btn-img');

navBtn.onclick = () => {
  if (nav.classList.toggle('open')) {
    navBtnImg.src = "./img/icons/close-ico.svg"
  } else {
    navBtnImg.src = './img/icons/nav-btn.svg';
  }
}

// Form

const form = document.querySelector('#cooperation-form');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = new FormData(form);

  const res = await fetch('https://formspree.io/f/mykqpway', {
    method: 'POST',
    body: data,
    headers: { 'Accept': 'application/json' }
  });

  if (res.ok) {
    form.reset();
    alert('Спасибо! Сообщение отправлено ✅');
  } else {
    alert('Ошибка при отправке. Попробуй ещё раз.');
  }
});