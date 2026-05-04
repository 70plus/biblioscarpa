/* main.js — biblioscarpa theme
   Lightbox per immagini cliccabili.
   Zero dipendenze, vanilla JS ES2017.
*/

(function () {
  'use strict';

  const lightbox   = document.getElementById('lightbox');
  const lbImg      = document.getElementById('lightbox-img');
  const lbClose    = document.getElementById('lightbox-close');

  if (!lightbox || !lbImg) return;

  /* Apre il lightbox con l'immagine indicata */
  function openLightbox(src, alt) {
    lbImg.src = src;
    lbImg.alt = alt || '';
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  /* Chiude il lightbox */
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  /* --- Bind su tutte le immagini nel contenuto ----------- */
  /* Strategia 1: immagini con attributo data-lightbox      */
  document.querySelectorAll('.page-content img[data-lightbox]').forEach(function (img) {
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Clicca per ingrandire: ' + (img.alt || 'immagine'));
    img.addEventListener('click', function () { openLightbox(img.src, img.alt); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(img.src, img.alt); }
    });
  });

  /* Strategia 2: link che avvolgono un'immagine (pattern Markdown standard)
     Es. in Markdown: [![alt](img.png)](img.png)
     Se l'href del link == src dell'immagine figlia → intercetta e apre lightbox */
  document.querySelectorAll('.page-content a').forEach(function (a) {
    var img = a.querySelector('img');
    if (!img) return;
    var href = a.getAttribute('href') || '';
    if (/\.(png|jpe?g|gif|webp|svg|avif)(\?.*)?$/i.test(href)) {
      a.setAttribute('aria-label', 'Clicca per ingrandire: ' + (img.alt || 'immagine'));
      img.style.cursor = 'zoom-in';
      a.addEventListener('click', function (e) {
        e.preventDefault();
        openLightbox(href, img.alt);
      });
    }
  });

  /* --- Chiusura ------------------------------------------ */
  lbClose.addEventListener('click', closeLightbox);

  /* Click sul backdrop (fuori immagine) chiude */
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  /* ESC chiude */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });

})();

/* --- Dropdown navbar -------------------------------------- */
document.querySelectorAll('.nav-item.has-dropdown > a').forEach(function(trigger) {
  trigger.addEventListener('click', function(e) {
    e.preventDefault();
    var item = trigger.closest('.nav-item');
    var isOpen = item.classList.contains('is-open');
    document.querySelectorAll('.nav-item.is-open').forEach(function(el) {
      el.classList.remove('is-open');
      el.querySelector('a').setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});

document.addEventListener('click', function(e) {
  if (!e.target.closest('.nav-item.has-dropdown')) {
    document.querySelectorAll('.nav-item.is-open').forEach(function(el) {
      el.classList.remove('is-open');
      el.querySelector('a').setAttribute('aria-expanded', 'false');
    });
  }
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.nav-item.is-open').forEach(function(el) {
      el.classList.remove('is-open');
      el.querySelector('a').setAttribute('aria-expanded', 'false');
    });
  }
});
