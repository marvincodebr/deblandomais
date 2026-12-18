// MODAL ABRIR IMAGEM CARROSSEL INÍCIO 🟢

// Função para abrir o modal
function openModal(imageSrc) {
   const modal = document.getElementById('modal');
   const modalImage = document.getElementById('modalImage');
   modalImage.src = imageSrc; // Define a fonte da imagem do modal
   modal.style.display = 'flex'; // Exibe o modal
}

// Função para fechar o modal
function closeModal() {
   const modal = document.getElementById('modal');
   modal.style.display = 'none'; // Oculta o modal
}

// Função para iniciar o movimento automático do carrossel
function startAutoScroll() {
   scrollCarrossel(scrollDirection); // Chama a função de rolar na direção especificada
}
// MODAL ABRIR IMAGEM CARROSSEL FINAL 🔴



// BARRA ACTIVE NAV ITEM 🟢
document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-item a");
 
    function updateActiveLink() {
       let currentSection = "";
 
       // Verifica qual seção está visível no viewport
       sections.forEach((section) => {
          const sectionTop = section.offsetTop - 200; // Considera o offset do header
          const sectionHeight = section.offsetHeight;
          if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
             currentSection = section.getAttribute("id");
          }
       });
 
       // Atualiza a classe 'active' nos links
       navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href").includes(currentSection)) {
             link.classList.add("active");
          }
       });
    }
 
    // Chama a função ao carregar a página e ao fazer scroll
    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink);
 });
// BARRA ACTIVE NAV ITEM FIM 🔴

// CARROSSEL BANNER PRINCIPAL 🟢
document.addEventListener('DOMContentLoaded', () => {
   const carouselInner = document.querySelector('.carousel-banner-inner');
   const items = document.querySelectorAll('.carousel-banner-item');
   const prevButton = document.querySelector('.prev-banner');
   const nextButton = document.querySelector('.next-banner');

   let currentIndex = 0;
   const totalItems = items.length;

   // Função para mostrar o slide atual
   function showSlide(index) {
       if (index >= totalItems) {
           currentIndex = 0; // Volta ao início
       } else if (index < 0) {
           currentIndex = totalItems - 1; // Vai para o final
       } else {
           currentIndex = index;
       }

       const offset = -currentIndex * 100; // Calcula o deslocamento
       carouselInner.style.transform = `translateX(${offset}%)`;
   }

   // Eventos para os botões
   prevButton.addEventListener('click', () => {
       showSlide(currentIndex - 1);
   });

   nextButton.addEventListener('click', () => {
       showSlide(currentIndex + 1);
   });

   // Avanço automático a cada 5 segundos
   let autoSlide = setInterval(() => {
       showSlide(currentIndex + 1);
   }, 10000);

   // Parar o avanço automático ao interagir
   [prevButton, nextButton].forEach(button => {
       button.addEventListener('click', () => {
           clearInterval(autoSlide);
           autoSlide = setInterval(() => {
               showSlide(currentIndex + 1);
           }, 10000);
       });
   });
});

// CARROSSEL BANNER FIM 🔴


// BOTÃO WPP 🟢
document.addEventListener("DOMContentLoaded", () => {
    console.log("Botão de WhatsApp carregado!");
});
// BOTÃO WPP FIM 🔴


// ANIMAÇÃO SCROLL REVEAL INÍCIO 🟢
ScrollReveal().reveal('#header', {
    origin: 'top',   // De onde a animação começa (bottom, top, left, right)
    distance: '50px',   // Distância percorrida pelo elemento
    duration: 3000,     // Duração da animação em milissegundos
    delay: 400,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.carousel-banner', {
    origin: 'top',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 1500,     // Duração da animação em milissegundos
    delay: 100,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.banner-brands', {
    origin: 'bottom',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 1500,     // Duração da animação em milissegundos
    delay: 300,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.banner-brands-mobile', {
    origin: 'bottom',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 1500,     // Duração da animação em milissegundos
    delay: 300,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.banner-mobile-media', {
    origin: 'bottom',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 1500,     // Duração da animação em milissegundos
    delay: 600,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.carrossel', {
    origin: 'bottom',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 1500,     // Duração da animação em milissegundos
    delay: 300,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.banner-services', {
    origin: 'top',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 1500,     // Duração da animação em milissegundos
    delay: 100,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.catalogo', {
    origin: 'bottom',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 1500,     // Duração da animação em milissegundos
    delay: 300,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.banner-about', {
    origin: 'top',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 1500,     // Duração da animação em milissegundos
    delay: 300,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.about-text', {
    origin: 'bottom',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 2500,     // Duração da animação em milissegundos
    delay: 500,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});

ScrollReveal().reveal('.store-img', {
    origin: 'bottom',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 2000,     // Duração da animação em milissegundos
    delay: 1000,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.form-and-address', {
    origin: 'bottom',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 2500,     // Duração da animação em milissegundos
    delay: 300,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.banner-contact', {
    origin: 'top',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 2500,     // Duração da animação em milissegundos
    delay: 300,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('#whatsapp-button', {
    origin: 'bottom',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 3000,     // Duração da animação em milissegundos
    delay: 1000,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.contacts-links', {
    duration: 3000,     // Duração da animação em milissegundos
    delay: 1000,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.localization', {
    origin: 'bottom',   // De onde a animação começa (bottom, top, left, right)
    distance: '100px',   // Distância percorrida pelo elemento
    duration: 3000,     // Duração da animação em milissegundos
    delay: 1000,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});
ScrollReveal().reveal('.popup', {
    
    duration: 2500,     // Duração da animação em milissegundos
    delay: 400,         // Atraso antes de começar a animação
    reset: true         // Se a animação deve ser executada novamente ao rolar para fora e voltar
});

// ANIMAÇÃO SCROLL REVEAL FIM 🔴


// BOTÃO MENU MOBILE INÍCIO 🟢

document.addEventListener("DOMContentLoaded", function() {
    const buttonBar = document.getElementById('button__bar');
    const mobileMenu = document.querySelector('.mobile-menu');
    


    buttonBar.addEventListener('click', () => {
      buttonBar.classList.toggle('active');
      mobileMenu.classList.toggle('visible');
    });

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        buttonBar.classList.remove('active');
        mobileMenu.classList.remove('visible');
      });
    });
});
// BOTÃO MENU MOBILE FIM 🔴


// SCROOL PULAR SECTION INÍCIO 🟢

const sections = document.querySelectorAll("section");
let currentSection = 0; // Começa na primeira seção

// Função para rolar até a seção desejada
const scrollToSection = (index) => {
  if (index >= 0 && index < sections.length) {
    sections[index].scrollIntoView({ behavior: "auto" }); // Pula direto para a seção
    currentSection = index; // Atualiza a seção atual
  }
};

// Detecta o scroll do mouse
window.addEventListener("wheel", (event) => {
  if (event.deltaY > 0) {
    // Scroll para baixo
    scrollToSection(currentSection + 1);
  } else if (event.deltaY < 0) {
    // Scroll para cima
    scrollToSection(currentSection - 1);
  }
});
// SCROOL PULAR SECTION FINAL 🔴


// BOTOES PREV NEXT CARROSSEL FOTOS INÍCIO 🟢

const carrosselInner = document.querySelector('.carrossel-inner');
const items = document.querySelectorAll('.carrossel-item');
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');
let currentIndex = 0;
const totalItems = items.length;
const intervalTime = 3000;

function updateCarrossel() {
   carrosselInner.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function showNext() {
   currentIndex = (currentIndex + 1) % totalItems;
   updateCarrossel();
}

function showPrev() {
   currentIndex = (currentIndex - 1 + totalItems) % totalItems;
   updateCarrossel();
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}


nextButton.addEventListener('click', showNext);
prevButton.addEventListener('click', showPrev);

let autoSlide = setInterval(showNext, intervalTime);

// Parar o auto-slide ao interagir
document.querySelector('.carrossel').addEventListener('mouseenter', () => clearInterval(autoSlide));
document.querySelector('.carrossel').addEventListener('mouseleave', () => autoSlide = setInterval(showNext, intervalTime));

// BOTOES PREV NEXT CARROSSEL FOTOS  FIM 🔴


// COOKIES INÍCIO 🟢
(function () {
  "use strict";

  const KEY = "dm_cookie_consent";
  const banner = document.getElementById("dm-cookie-banner");
  const modal = document.getElementById("dm-cookie-modal");
  const reopen = document.getElementById("dm-cookie-reopen");

  const analytics = document.getElementById("dm-cookie-analytics");
  const marketing = document.getElementById("dm-cookie-marketing");

  function getConsent() {
    try {
      return JSON.parse(localStorage.getItem(KEY));
    } catch (e) {
      return null;
    }
  }

  function applyConsent(consent) {
    // Disponibiliza as preferências para outros scripts do site.
    window.DM_COOKIE_CONSENT = consent;

    window.dispatchEvent(new CustomEvent("dmCookieConsentChanged", {
      detail: consent
    }));
  }

  function saveConsent(analyticsAllowed, marketingAllowed) {
    const consent = {
      necessary: true,
      analytics: !!analyticsAllowed,
      marketing: !!marketingAllowed,
      updatedAt: new Date().toISOString(),
      version: 1
    };

    try {
      localStorage.setItem(KEY, JSON.stringify(consent));
    } catch (e) {
      console.error("Não foi possível salvar as preferências de cookies.");
    }

    applyConsent(consent);
    banner.style.display = "none";
    modal.hidden = true;
    reopen.hidden = false;
  }

  function showBanner() {
    banner.style.display = "block";
    reopen.hidden = true;
  }

  function openSettings() {
    const consent = getConsent();

    analytics.checked = !!(consent && consent.analytics);
    marketing.checked = !!(consent && consent.marketing);

    modal.hidden = false;
  }

  function closeSettings() {
    modal.hidden = true;

    if (!getConsent()) {
      showBanner();
    } else {
      reopen.hidden = false;
    }
  }

  document.getElementById("dm-cookie-accept")
    .addEventListener("click", function () {
      saveConsent(true, true);
    });

  document.getElementById("dm-cookie-reject")
    .addEventListener("click", function () {
      saveConsent(false, false);
    });

  document.getElementById("dm-cookie-settings")
    .addEventListener("click", openSettings);

  document.getElementById("dm-cookie-save")
    .addEventListener("click", function () {
      saveConsent(analytics.checked, marketing.checked);
    });

  document.getElementById("dm-cookie-close")
    .addEventListener("click", closeSettings);

  reopen.addEventListener("click", openSettings);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) closeSettings();
  });

  const existing = getConsent();

  if (existing && existing.version === 1) {
    applyConsent(existing);
    banner.style.display = "none";
    reopen.hidden = false;
  } else {
    showBanner();
  }

  // API para consultar o consentimento em outros scripts.
  window.DMCookieConsent = {
    get: getConsent,
    has: function (category) {
      const consent = getConsent();
      return !!(consent && consent[category] === true);
    },
    openSettings: openSettings,
    revoke: function () {
      try {
        localStorage.removeItem(KEY);
      } catch (e) {}
      window.DM_COOKIE_CONSENT = null;
      showBanner();
    }
  };
})();

// COOKIES FIM 🔴



// VIDEO POPUP 🟢


document.addEventListener("DOMContentLoaded", function() {
    const video = document.getElementById("popupVideo");
    video.muted = true;
    video.play().catch(error => console.log("Autoplay bloqueado: ", error));
});

function fecharPopup() {
    document.getElementById("videoPopup").style.display = "none";
    document.getElementById("popupVideo").pause();
}

// VIDEO POPUP 🔴


// FORM E-MAILJS INÍCIO 🟢
// Inicia o EmailJS com a sua Public Key 
emailjs.init("rRF9IojEKFXzX0Td3");

// Seleciona o formulário pelo ID e adiciona um event listener ao submit
document.getElementById("budget-form").addEventListener("submit", function (event) {
  event.preventDefault(); // Previne o comportamento padrão de recarregar a página

  // Coleta os dados do formulário
  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    message: document.getElementById("budget-text").value,
  };

  // Envia os dados usando o EmailJS
  emailjs.send("service_6r123hi", "template_tqpkcnz", formData)
    .then(function (response) {
      console.log("SUCCESS!", response.status, response.text);
      alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");
      document.getElementById("budget-form").reset(); // Reseta o formulário
    })
    .catch(function (error) {
      console.error("FAILED...", error);
      alert("Ocorreu um erro ao enviar sua mensagem. Tente novamente mais tarde.");
    });
});
// FORM E-MAILJS FIM 🔴
