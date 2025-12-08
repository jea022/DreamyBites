const defaultConfig = {
  background_color: '#FFFFFF',
  primary_color: '#78A0D9',
  secondary_surface_color: '#DDE9F8',
  text_color: '#1F2937',
  accent_color: '#FFE7A3',
  font_family: 'Poppins',
  font_size: 16,
  hero_title: 'Dreamy Bites',
  hero_subtitle: 'Pedacitos de cielo que endulzan tu día',
  hero_cta: 'Haz tu pedido',
  about_title: 'Sobre Nosotros',
  about_description: 'En Dreamy Bites creamos postres artesanales con amor y dedicación. Cada bocado es un pedacito de cielo diseñado para endulzar tus momentos especiales. Usamos ingredientes de calidad y ponemos nuestro corazón en cada creación.',
  menu_title: 'Nuestro Menú',
  contact_title: 'Contáctanos',
  whatsapp_text: 'Chatea con nosotros'
};

function applyThemeVars({backgroundColor, primaryColor, secondarySurface, textColor, accentColor, fontFamily, baseSize}){
  const root = document.documentElement;
  root.style.setProperty('--background-color', backgroundColor);
  root.style.setProperty('--primary-color', primaryColor);
  root.style.setProperty('--secondary-surface', secondarySurface);
  root.style.setProperty('--text-color', textColor);
  root.style.setProperty('--accent-color', accentColor);
  root.style.setProperty('--base-font', fontFamily + ", 'Poppins', sans-serif");

  // font sizing tweaks
  const heroTitle = document.getElementById('heroTitle');
  const heroSubtitle = document.getElementById('heroSubtitle');
  if(heroTitle) heroTitle.style.fontSize = `${baseSize * 3.5}px`;
  if(heroSubtitle) heroSubtitle.style.fontSize = `${baseSize * 1.5}px`;
  document.querySelector('.main-wrapper').style.fontSize = `${baseSize}px`;
}

async function onConfigChange(config){
  config = config || {};
  const customFont = config.font_family || defaultConfig.font_family;
  const baseSize = config.font_size || defaultConfig.font_size;
  const backgroundColor = config.background_color || defaultConfig.background_color;
  const primaryColor = config.primary_color || defaultConfig.primary_color;
  const secondarySurface = config.secondary_surface_color || defaultConfig.secondary_surface_color;
  const textColor = config.text_color || defaultConfig.text_color;
  const accentColor = config.accent_color || defaultConfig.accent_color;

  applyThemeVars({
    backgroundColor,
    primaryColor,
    secondarySurface,
    textColor,
    accentColor,
    fontFamily: customFont,
    baseSize
  });

  // Update text content
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if(el) el.textContent = value;
  }

  setText('heroTitle', config.hero_title || defaultConfig.hero_title);
  setText('heroSubtitle', config.hero_subtitle || defaultConfig.hero_subtitle);
  setText('heroCTA', config.hero_cta || defaultConfig.hero_cta);
  setText('aboutTitle', config.about_title || defaultConfig.about_title);
  setText('aboutDescription', config.about_description || defaultConfig.about_description);

  const menuTitleEl = document.getElementById('menuTitle');
  if(menuTitleEl) menuTitleEl.innerHTML = `<span class="star-accent">✨</span>${(config.menu_title || defaultConfig.menu_title)}<span class="star-accent">✨</span>`;

  setText('contactTitle', config.contact_title || defaultConfig.contact_title);
  setText('whatsappText', config.whatsapp_text || defaultConfig.whatsapp_text);
}

function mapToCapabilities(config){
  return {
    recolorables: [
      { get: () => config.background_color || defaultConfig.background_color, set: (v) => { config.background_color = v; window.elementSdk?.setConfig?.({ background_color: v }); } },
      { get: () => config.secondary_surface_color || defaultConfig.secondary_surface_color, set: (v) => { config.secondary_surface_color = v; window.elementSdk?.setConfig?.({ secondary_surface_color: v }); } },
      { get: () => config.text_color || defaultConfig.text_color, set: (v) => { config.text_color = v; window.elementSdk?.setConfig?.({ text_color: v }); } },
      { get: () => config.primary_color || defaultConfig.primary_color, set: (v) => { config.primary_color = v; window.elementSdk?.setConfig?.({ primary_color: v }); } },
      { get: () => config.accent_color || defaultConfig.accent_color, set: (v) => { config.accent_color = v; window.elementSdk?.setConfig?.({ accent_color: v }); } }
    ],
    borderables: [],
    fontEditable: { get: () => config.font_family || defaultConfig.font_family, set: (v) => { config.font_family = v; window.elementSdk?.setConfig?.({ font_family: v }); } },
    fontSizeable: { get: () => config.font_size || defaultConfig.font_size, set: (v) => { config.font_size = v; window.elementSdk?.setConfig?.({ font_size: v }); } }
  }
}

function mapToEditPanelValues(config){
  return new Map([
    ['hero_title', config.hero_title || defaultConfig.hero_title],
    ['hero_subtitle', config.hero_subtitle || defaultConfig.hero_subtitle],
    ['hero_cta', config.hero_cta || defaultConfig.hero_cta],
    ['about_title', config.about_title || defaultConfig.about_title],
    ['about_description', config.about_description || defaultConfig.about_description],
    ['menu_title', config.menu_title || defaultConfig.menu_title],
    ['contact_title', config.contact_title || defaultConfig.contact_title],
    ['whatsapp_text', config.whatsapp_text || defaultConfig.whatsapp_text]
  ]);
}

// Smooth scroll for navigation & Mobile hamburger toggle & Sticky navbar
document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Initialize SDK if present
  if(window.elementSdk){
    window.elementSdk.init({ defaultConfig, onConfigChange, mapToCapabilities, mapToEditPanelValues });
  } else {
    // apply defaults on load
    onConfigChange(defaultConfig);
  }

  // Ensure sticky navbar doesn't cover content: set top padding equal to navbar height
  const navbar = document.getElementById('navbar');
  const mainWrapper = document.querySelector('.main-wrapper');
  function updateContentTopPadding(){
    if(navbar && mainWrapper){
      const h = navbar.offsetHeight;
      mainWrapper.style.paddingTop = h + 'px';
    }
  }
  updateContentTopPadding();
  window.addEventListener('resize', updateContentTopPadding);

  // Mobile hamburger toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if(hamburger && navbar && navLinks){
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navbar.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      // when opening, focus first link for accessibility
      if(isOpen){
        const firstLink = navLinks.querySelector('a');
        if(firstLink) firstLink.focus();
      }
    });

    // close menu when a link is clicked (mobile)
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      if(navbar.classList.contains('open')){
        navbar.classList.remove('open');
        hamburger.setAttribute('aria-expanded','false');
      }
    }));

    // close menu when clicking outside
    document.addEventListener('click', (e) => {
      if(!navbar.contains(e.target) && navbar.classList.contains('open')){
        navbar.classList.remove('open');
        hamburger.setAttribute('aria-expanded','false');
      }
    });
  }
});
