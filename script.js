// Simple interactivity: mobile nav, project modal, current year
document.addEventListener('DOMContentLoaded', function () {
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // mobile nav toggle
  const nav = document.getElementById('main-nav');
  const navToggle = document.getElementById('nav-toggle');
  navToggle.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true' || false;
    this.setAttribute('aria-expanded', !expanded);
    if (!expanded) {
      nav.setAttribute('aria-hidden', 'false');
    } else {
      nav.setAttribute('aria-hidden', 'true');
    }
  });

  // project modal
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalLinks = document.getElementById('modal-links');
  const closeBtn = modal.querySelector('.modal-close');

  function openModal(title, desc, linksObj) {
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalLinks.innerHTML = '';
    try {
      const links = JSON.parse(linksObj);
      if (links.demo) {
        const a = document.createElement('a');
        a.href = links.demo;
        a.textContent = 'Voir la démo';
        a.target = "_blank";
        a.rel = "noopener";
        a.className = 'btn btn-sm';
        modalLinks.appendChild(a);
      }
      if (links.code) {
        const a2 = document.createElement('a');
        a2.href = links.code;
        a2.textContent = 'Voir le code';
        a2.target = "_blank";
        a2.rel = "noopener";
        a2.className = 'link small';
        a2.style.marginLeft = '0.75rem';
        modalLinks.appendChild(a2);
      }
    } catch(e){
      // no links
    }
    modal.setAttribute('aria-hidden', 'false');
    modal.focus();
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.project-card .view-project').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const card = e.target.closest('.project-card');
      const title = card.dataset.title || 'Projet';
      const desc = card.dataset.desc || 'Description non disponible';
      const links = card.dataset.links || '{}';
      openModal(title, desc, links);
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });
});



// === SMOOTH SLIDE ANIMATIONS ===

// Quand une section entre dans la zone visible, on lui ajoute la classe "visible"
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 } // dès que 20% d’une section est visible
);

// Cibler toutes les sections à animer
document.querySelectorAll(".section").forEach((section) => {
  observer.observe(section);
});

// === SMOOTH SCROLL FOR NAVIGATION ===
// (déjà géré par scroll-behavior: smooth dans CSS, mais on s'assure que ça marche partout)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// === MENU BURGER ===
const toggle = document.getElementById('nav-toggle');
const nav = document.getElementById('main-nav');
toggle.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', !expanded);
  nav.classList.toggle('open');
});

// === ANNÉE AUTOMATIQUE DANS LE FOOTER ===
document.getElementById("year").textContent = new Date().getFullYear();
