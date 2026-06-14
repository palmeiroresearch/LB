/* ══════════════════════════════════════════════
   LOTUS & BAMBOO — i18n.js
   Bilingual: English (default) / Spanish
══════════════════════════════════════════════ */

const T = {};

/* ════════════════════════════════
   ENGLISH
════════════════════════════════ */
T.en = {
  /* nav */
  'nav.home':         'Home',
  'nav.about':        'About',
  'nav.services':     'Services',
  'nav.gallery':      'Gallery',
  'nav.journal':      'Journal',
  'nav.testimonials': 'Testimonials',
  'nav.contact':      'Contact',
  'nav.book':         'Book Now',

  /* hero */
  'hero.eyebrow':     'Wellness · Restoration · Balance',
  'hero.title':       'Where the body<br/><em>finds its peace</em>',
  'hero.subtitle':    'Muscle therapy and massage that fuses ancient techniques<br class="br-d"/> with modern science to restore your inner balance.',
  'hero.btn_book':    'Book your session',
  'hero.btn_services':'View services',
  'hero.scroll':      'Discover more',

  /* stats */
  'stats.clients':      'Happy clients',
  'stats.years':        'Years of experience',
  'stats.therapies':    'Specialized therapies',
  'stats.satisfaction': 'Satisfaction guaranteed',

  /* about */
  'about.eyebrow':      'Our story',
  'about.title':        'A sanctuary created<br/><em>for your wellbeing</em>',
  'about.desc1':        'At <strong>Lotus & Bamboo</strong> we believe that true wellbeing is born from the harmony between mind, body and spirit. Since our founding, we have combined high-level therapeutic techniques with an environment that invites total calm.',
  'about.desc2':        'Our certified therapists design each session in a personalized way, ensuring that every visit is a unique and transformative experience.',
  'about.pillar1':      'Certified therapeutic techniques',
  'about.pillar2':      'Natural & organic products',
  'about.pillar3':      'Atmosphere of absolute serenity',
  'about.pillar4':      'Personalized sessions',
  'about.btn':          'Explore services',
  'about.badge_cert':   'Certified',
  'about.badge_sub':    'Body therapy technicians',

  /* services */
  'services.eyebrow':   'What we offer',
  'services.title':     'Our <em>therapies</em>',
  'services.intro':     'Each treatment is designed to bring your body to a state of deep restoration.',

  's1.name':     'Relaxation Massage',
  's1.desc':     'Complete release of muscle tension with long, fluid movements that induce deep calm.',
  's1.duration': '60 – 90 min',
  's1.price':    'From $75',
  's1.book':     'Book →',

  's2.name':     'Deep Tissue',
  's2.desc':     'High-pressure technique reaching the deepest muscle layers, ideal for chronic pain.',
  's2.duration': '60 – 90 min',
  's2.price':    'From $90',
  's2.book':     'Book →',

  's3.name':     'Hot Stones',
  's3.desc':     'Thermal volcanic stones that dissolve muscle knots and promote energetic circulation.',
  's3.duration': '90 min',
  's3.price':    'From $110',
  's3.book':     'Book →',

  's4.name':     'Aromatherapy',
  's4.desc':     'Pure essential oils that activate the limbic system, elevating mood and reducing stress.',
  's4.duration': '60 min',
  's4.price':    'From $70',
  's4.book':     'Book →',

  's5.name':     'Body Spa',
  's5.desc':     'Exfoliation, wrapping and deep hydration for renewed skin and a fully revitalized body.',
  's5.duration': '90 – 120 min',
  's5.price':    'From $130',
  's5.book':     'Book →',

  's6.name':     'Muscle Recovery',
  's6.desc':     'Specific program for athletes and active people. Releases tissue, improves range of motion.',
  's6.duration': '60 – 90 min',
  's6.price':    'From $95',
  's6.book':     'Book →',

  /* experience strip */
  'exp.title': 'An experience designed<br/><em>for all the senses</em>',
  'exp.desc':  'From the moment you walk through our door, every detail is designed to bring you to a state of absolute peace.',
  'exp.btn':   'Book now',
  'exp.feat1': 'Healing music & aromas',
  'exp.feat2': 'Controlled ambient temperature',
  'exp.feat3': 'Privacy & confidentiality',
  'exp.feat4': 'Prior personalized consultation',

  /* testimonials */
  'test.eyebrow': 'Testimonials',
  'test.title':   'What our<br/><em>clients say</em>',

  'test1.quote': 'The deep tissue massage changed my life. I had been dealing with chronic back pain for months, and after just three sessions I feel relief I didn\'t think was possible.',
  'test1.role':  'Frequent client',
  'test2.quote': 'The atmosphere is simply magical. The hot stones and aromatherapy transported me to another level of relaxation. Totally recommended.',
  'test2.role':  'Professional athlete',
  'test3.quote': 'The staff is incredibly professional and attentive. Every session feels personalized. It\'s the best spa I\'ve visited — and I\'ve visited many.',
  'test3.role':  'Corporate executive',
  'test4.quote': 'I came as a birthday gift and returned five more times. The complete body spa experience with exfoliation is absolutely transformative.',
  'test4.role':  'Graphic designer',

  /* gallery */
  'gallery.eyebrow': 'Our space',
  'gallery.title':   'A sanctuary for <em>the senses</em>',
  'gallery.intro':   'Spaces designed to disconnect you from the world and reconnect you with yourself.',
  'gallery.cap1':    'Reception & Lounge',
  'gallery.cap2':    'Therapy Rooms',
  'gallery.cap3':    'Hot Stone Ritual',
  'gallery.cap4':    'Zen Garden',
  'gallery.cap5':    'Aroma Bar',

  /* journal */
  'journal.eyebrow':    'From our journal',
  'journal.title':      'Notes on <em>wellbeing</em>',
  'journal.all':        'View all articles →',
  'journal.read':       'Read more →',
  'journal.tag1':       'Self-care',
  'journal.date1':      'May 2026 · 5 min read',
  'journal.p1_title':   '5 breathing rituals to release daily stress',
  'journal.p1_excerpt': 'Simple techniques you can practice anywhere to calm the nervous system in minutes.',
  'journal.tag2':       'Therapy',
  'journal.date2':      'April 2026 · 7 min read',
  'journal.p2_title':   'Deep tissue vs. relaxation: which do you need?',
  'journal.p2_excerpt': 'Understanding the difference helps you choose the perfect treatment for your body.',
  'journal.tag3':       'Rituals',
  'journal.date3':      'March 2026 · 4 min read',
  'journal.p3_title':   'The ancient power of aromatherapy',
  'journal.p3_excerpt': 'How essential oils have been used for centuries to heal body and mind.',

  /* faq */
  'faq.eyebrow': 'Questions',
  'faq.title':   'Everything you<br/><em>want to know</em>',
  'faq.desc':    'Can\'t find your answer? Reach out and we\'ll be glad to help you.',
  'faq.btn':     'Contact us',
  'faq.q1': 'How early should I arrive for my appointment?',
  'faq.a1': 'We recommend arriving 10–15 minutes before your session so you can relax, fill out a brief health form, and begin your experience without rushing.',
  'faq.q2': 'What should I wear during the session?',
  'faq.a2': 'Wear whatever feels comfortable. During the massage we use towels and sheets to ensure your privacy and comfort at all times.',
  'faq.q3': 'Can I choose the pressure of my massage?',
  'faq.a3': 'Absolutely. Your therapist will adjust the pressure to your preference and needs. Communication is key to a perfect session.',
  'faq.q4': 'What is your cancellation policy?',
  'faq.a4': 'You may cancel or reschedule up to 24 hours before your appointment at no charge. Later cancellations may incur a fee.',
  'faq.q5': 'Do you offer gift cards?',
  'faq.a5': 'Yes. Our gift cards are the perfect present for any occasion. Ask our team and give the gift of wellbeing.',

  /* newsletter */
  'news.title':       'Join our <em>circle of calm</em>',
  'news.desc':        'Subscribe for exclusive offers, wellness rituals and seasonal promotions — straight to your inbox.',
  'news.placeholder': 'Your email address',
  'news.btn':         'Subscribe',
  'news.success':     'Welcome ✓',

  /* booking */
  'book.eyebrow': 'Reservations',
  'book.title':   'Your wellness<br/><em>session awaits you</em>',
  'book.desc':    'Fill out the form and a member of our team will confirm your appointment in less than 24 hours.',

  'form.fname':         'First Name',
  'form.lname':         'Last Name',
  'form.email':         'Email',
  'form.phone':         'Phone',
  'form.service_label': 'Desired service',
  'form.date':          'Preferred date',
  'form.time':          'Preferred time',
  'form.notes':         'Additional notes',
  'form.submit':        'Request reservation',
  'form.success':       'Request sent! ✓',

  'form.ph_fname': 'Your first name',
  'form.ph_lname': 'Your last name',
  'form.ph_email': 'your@email.com',
  'form.ph_phone': '(555) 000-0000',
  'form.ph_notes': 'Areas of focus, special conditions, preferences...',

  'form.service_default': 'Select a service',
  'form.time_default':    'Select a time',

  'form.services': [
    'Relaxation Massage (60 min)',
    'Relaxation Massage (90 min)',
    'Deep Tissue (60 min)',
    'Deep Tissue (90 min)',
    'Hot Stones (90 min)',
    'Aromatherapy (60 min)',
    'Body Spa (90 min)',
    'Body Spa (120 min)',
    'Muscle Recovery (60 min)',
    'Muscle Recovery (90 min)',
  ],

  'form.times': [
    '9:00 AM','10:00 AM','11:00 AM','12:00 PM',
    '1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM'
  ],

  /* footer */
  'footer.tagline':      'Restoring balance, one session at a time.',
  'footer.nav_title':    'Navigation',
  'footer.srv_title':    'Services',
  'footer.cnt_title':    'Contact',
  'footer.hrs_title':    'Hours',
  'footer.hrs_weekdays': 'Mon – Fri: 9:00 AM – 7:00 PM',
  'footer.hrs_saturday': 'Saturday: 9:00 AM – 6:00 PM',
  'footer.hrs_sunday':   'Sunday: 10:00 AM – 4:00 PM',
  'footer.copyright':    '© 2026 Lotus & Bamboo Muscle Therapy Center. All rights reserved.',
  'footer.made_with':    'Designed with <em>love</em> and <em>intention</em>',
};

/* ════════════════════════════════
   SPANISH
════════════════════════════════ */
T.es = {
  /* nav */
  'nav.home':         'Inicio',
  'nav.about':        'Nosotros',
  'nav.services':     'Servicios',
  'nav.gallery':      'Galería',
  'nav.journal':      'Blog',
  'nav.testimonials': 'Testimonios',
  'nav.contact':      'Contacto',
  'nav.book':         'Reservar',

  /* hero */
  'hero.eyebrow':     'Bienestar · Restauración · Equilibrio',
  'hero.title':       'Donde el cuerpo<br/><em>encuentra su paz</em>',
  'hero.subtitle':    'Terapias de músculo y masaje que fusionan técnicas ancestrales<br class="br-d"/> con ciencia moderna para restaurar tu equilibrio interior.',
  'hero.btn_book':    'Reserva tu sesión',
  'hero.btn_services':'Ver servicios',
  'hero.scroll':      'Descubre más',

  /* stats */
  'stats.clients':      'Clientes felices',
  'stats.years':        'Años de experiencia',
  'stats.therapies':    'Terapias especializadas',
  'stats.satisfaction': 'Satisfacción garantizada',

  /* about */
  'about.eyebrow':    'Nuestra historia',
  'about.title':      'Un santuario creado<br/><em>para tu bienestar</em>',
  'about.desc1':      'En <strong>Lotus & Bamboo</strong> creemos que el verdadero bienestar nace de la armonía entre mente, cuerpo y espíritu. Desde nuestros inicios, hemos combinado técnicas terapéuticas de alto nivel con un ambiente que invita a la calma total.',
  'about.desc2':      'Nuestros terapeutas certificados diseñan cada sesión de manera personalizada, asegurando que cada visita sea una experiencia transformadora única.',
  'about.pillar1':    'Técnicas terapéuticas certificadas',
  'about.pillar2':    'Productos naturales y orgánicos',
  'about.pillar3':    'Ambiente de serenidad absoluta',
  'about.pillar4':    'Sesiones personalizadas',
  'about.btn':        'Explorar servicios',
  'about.badge_cert': 'Certificados',
  'about.badge_sub':  'Técnicos en terapia corporal',

  /* services */
  'services.eyebrow': 'Lo que ofrecemos',
  'services.title':   'Nuestras <em>terapias</em>',
  'services.intro':   'Cada tratamiento está diseñado para llevar tu cuerpo a un estado de restauración profunda.',

  's1.name':     'Masaje Relajante',
  's1.desc':     'Liberación completa de tensión muscular con movimientos largos y fluidos que inducen calma profunda.',
  's1.duration': '60 – 90 min',
  's1.price':    'Desde $75',
  's1.book':     'Reservar →',

  's2.name':     'Tejido Profundo',
  's2.desc':     'Técnica de alta presión que alcanza las capas musculares más profundas, ideal para dolores crónicos.',
  's2.duration': '60 – 90 min',
  's2.price':    'Desde $90',
  's2.book':     'Reservar →',

  's3.name':     'Piedras Calientes',
  's3.desc':     'Piedras volcánicas termales que disuelven nudos musculares y promueven circulación energética.',
  's3.duration': '90 min',
  's3.price':    'Desde $110',
  's3.book':     'Reservar →',

  's4.name':     'Aromaterapia',
  's4.desc':     'Aceites esenciales puros que activan el sistema límbico, elevando el estado de ánimo y reduciendo el estrés.',
  's4.duration': '60 min',
  's4.price':    'Desde $70',
  's4.book':     'Reservar →',

  's5.name':     'Spa Corporal',
  's5.desc':     'Exfoliación, envoltura y hidratación profunda para una piel renovada y un cuerpo completamente revitalizado.',
  's5.duration': '90 – 120 min',
  's5.price':    'Desde $130',
  's5.book':     'Reservar →',

  's6.name':     'Recuperación Muscular',
  's6.desc':     'Programa específico para deportistas y personas activas. Libera el tejido, mejora rango de movimiento.',
  's6.duration': '60 – 90 min',
  's6.price':    'Desde $95',
  's6.book':     'Reservar →',

  /* experience strip */
  'exp.title': 'Una experiencia diseñada<br/><em>para todos los sentidos</em>',
  'exp.desc':  'Desde el momento en que cruzas nuestra puerta, cada detalle está pensado para llevarte a un estado de paz absoluta.',
  'exp.btn':   'Agenda ahora',
  'exp.feat1': 'Música y aromas curativos',
  'exp.feat2': 'Temperatura ambiente controlada',
  'exp.feat3': 'Privacidad y confidencialidad',
  'exp.feat4': 'Consulta personalizada previa',

  /* testimonials */
  'test.eyebrow': 'Testimonios',
  'test.title':   'Lo que dicen<br/><em>nuestros clientes</em>',

  'test1.quote': 'El masaje de tejido profundo cambió mi vida. Llevaba meses con dolor de espalda crónico y después de solo tres sesiones siento un alivio que no creía posible.',
  'test1.role':  'Cliente frecuente',
  'test2.quote': 'El ambiente es simplemente mágico. Las piedras calientes y la aromaterapia me transportaron a otro nivel de relajación. Totalmente recomendado.',
  'test2.role':  'Atleta profesional',
  'test3.quote': 'El personal es increíblemente profesional y atento. Cada sesión se siente personalizada. Es el mejor spa que he visitado — y he visitado muchos.',
  'test3.role':  'Ejecutiva corporativa',
  'test4.quote': 'Vine como regalo de cumpleaños y volví cinco veces más. La experiencia de spa corporal completa con exfoliación es absolutamente transformadora.',
  'test4.role':  'Diseñadora gráfica',

  /* gallery */
  'gallery.eyebrow': 'Nuestro espacio',
  'gallery.title':   'Un santuario para <em>los sentidos</em>',
  'gallery.intro':   'Espacios diseñados para desconectarte del mundo y reconectarte contigo mismo.',
  'gallery.cap1':    'Recepción y Lounge',
  'gallery.cap2':    'Salas de Terapia',
  'gallery.cap3':    'Ritual de Piedras Calientes',
  'gallery.cap4':    'Jardín Zen',
  'gallery.cap5':    'Barra de Aromas',

  /* journal */
  'journal.eyebrow':    'Desde nuestro blog',
  'journal.title':      'Notas sobre <em>bienestar</em>',
  'journal.all':        'Ver todos los artículos →',
  'journal.read':       'Leer más →',
  'journal.tag1':       'Autocuidado',
  'journal.date1':      'Mayo 2026 · 5 min de lectura',
  'journal.p1_title':   '5 rituales de respiración para liberar el estrés diario',
  'journal.p1_excerpt': 'Técnicas simples que puedes practicar en cualquier lugar para calmar el sistema nervioso en minutos.',
  'journal.tag2':       'Terapia',
  'journal.date2':      'Abril 2026 · 7 min de lectura',
  'journal.p2_title':   'Tejido profundo vs. relajación: ¿cuál necesitas?',
  'journal.p2_excerpt': 'Entender la diferencia te ayuda a elegir el tratamiento perfecto para tu cuerpo.',
  'journal.tag3':       'Rituales',
  'journal.date3':      'Marzo 2026 · 4 min de lectura',
  'journal.p3_title':   'El poder ancestral de la aromaterapia',
  'journal.p3_excerpt': 'Cómo los aceites esenciales se han usado durante siglos para sanar cuerpo y mente.',

  /* faq */
  'faq.eyebrow': 'Preguntas',
  'faq.title':   'Todo lo que<br/><em>quieres saber</em>',
  'faq.desc':    '¿No encuentras tu respuesta? Escríbenos y con gusto te ayudaremos.',
  'faq.btn':     'Contáctanos',
  'faq.q1': '¿Con cuánta anticipación debo llegar a mi cita?',
  'faq.a1': 'Recomendamos llegar de 10 a 15 minutos antes de tu sesión para que puedas relajarte, completar un breve formulario de salud y comenzar tu experiencia sin prisas.',
  'faq.q2': '¿Qué debo usar durante la sesión?',
  'faq.a2': 'Usa lo que te resulte cómodo. Durante el masaje utilizamos toallas y sábanas para garantizar tu privacidad y comodidad en todo momento.',
  'faq.q3': '¿Puedo elegir la presión de mi masaje?',
  'faq.a3': 'Por supuesto. Tu terapeuta ajustará la presión según tu preferencia y necesidades. La comunicación es clave para una sesión perfecta.',
  'faq.q4': '¿Cuál es su política de cancelación?',
  'faq.a4': 'Puedes cancelar o reprogramar hasta 24 horas antes de tu cita sin cargo. Las cancelaciones posteriores pueden tener un costo.',
  'faq.q5': '¿Ofrecen tarjetas de regalo?',
  'faq.a5': 'Sí. Nuestras tarjetas de regalo son el presente perfecto para cualquier ocasión. Pregunta a nuestro equipo y regala bienestar.',

  /* newsletter */
  'news.title':       'Únete a nuestro <em>círculo de calma</em>',
  'news.desc':        'Suscríbete para recibir ofertas exclusivas, rituales de bienestar y promociones de temporada — directo a tu correo.',
  'news.placeholder': 'Tu correo electrónico',
  'news.btn':         'Suscribirme',
  'news.success':     '¡Bienvenido ✓',

  /* booking */
  'book.eyebrow': 'Reservaciones',
  'book.title':   'Tu sesión de<br/><em>bienestar te espera</em>',
  'book.desc':    'Completa el formulario y un miembro de nuestro equipo confirmará tu cita en menos de 24 horas.',

  'form.fname':         'Nombre',
  'form.lname':         'Apellido',
  'form.email':         'Email',
  'form.phone':         'Teléfono',
  'form.service_label': 'Servicio deseado',
  'form.date':          'Fecha preferida',
  'form.time':          'Horario preferido',
  'form.notes':         'Notas adicionales',
  'form.submit':        'Solicitar reservación',
  'form.success':       '¡Solicitud enviada! ✓',

  'form.ph_fname': 'Tu nombre',
  'form.ph_lname': 'Tu apellido',
  'form.ph_email': 'tu@email.com',
  'form.ph_phone': '(555) 000-0000',
  'form.ph_notes': 'Áreas de enfoque, condiciones especiales, preferencias...',

  'form.service_default': 'Selecciona un servicio',
  'form.time_default':    'Selecciona hora',

  'form.services': [
    'Masaje Relajante (60 min)',
    'Masaje Relajante (90 min)',
    'Tejido Profundo (60 min)',
    'Tejido Profundo (90 min)',
    'Piedras Calientes (90 min)',
    'Aromaterapia (60 min)',
    'Spa Corporal (90 min)',
    'Spa Corporal (120 min)',
    'Recuperación Muscular (60 min)',
    'Recuperación Muscular (90 min)',
  ],

  'form.times': [
    '9:00 AM','10:00 AM','11:00 AM','12:00 PM',
    '1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM'
  ],

  /* footer */
  'footer.tagline':      'Restaurando el equilibrio, una sesión a la vez.',
  'footer.nav_title':    'Navegación',
  'footer.srv_title':    'Servicios',
  'footer.cnt_title':    'Contacto',
  'footer.hrs_title':    'Horarios',
  'footer.hrs_weekdays': 'Lun – Vie: 9:00 AM – 7:00 PM',
  'footer.hrs_saturday': 'Sábado: 9:00 AM – 6:00 PM',
  'footer.hrs_sunday':   'Domingo: 10:00 AM – 4:00 PM',
  'footer.copyright':    '© 2026 Lotus & Bamboo Muscle Therapy Center. Todos los derechos reservados.',
  'footer.made_with':    'Diseñado con <em>amor</em> e <em>intención</em>',
};

/* ════════════════════════════════
   ENGINE
════════════════════════════════ */
const I18N = {
  current: 'en',

  init() {
    this.current = localStorage.getItem('lb_lang') || 'en';
    this.apply();
    this.bindButtons();
  },

  apply() {
    const t = T[this.current];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = t[el.dataset.i18n];
      if (v !== undefined) el.textContent = v;
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const v = t[el.dataset.i18nHtml];
      if (v !== undefined) el.innerHTML = v;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const v = t[el.dataset.i18nPlaceholder];
      if (v !== undefined) el.placeholder = v;
    });

    this._rebuildSelect('#service', t['form.service_default'], t['form.services']);
    this._rebuildSelect('#time',    t['form.time_default'],    t['form.times']);

    document.documentElement.lang = this.current;

    document.querySelectorAll('.lang-opt').forEach(btn =>
      btn.classList.toggle('active', btn.dataset.lang === this.current)
    );

    document.title = this.current === 'en'
      ? 'Lotus & Bamboo · Muscle Therapy Center'
      : 'Lotus & Bamboo · Centro de Terapia Muscular';

    /* let listeners (e.g. open FAQ items) re-measure after text changes */
    window.dispatchEvent(new Event('resize'));
  },

  _rebuildSelect(selector, defaultLabel, options) {
    const sel = document.querySelector(selector);
    if (!sel || !Array.isArray(options)) return;
    sel.innerHTML = `<option value="" disabled selected>${defaultLabel}</option>`;
    options.forEach(text => {
      const o = document.createElement('option');
      o.value = text;
      o.textContent = text;
      sel.appendChild(o);
    });
  },

  bindButtons() {
    document.querySelectorAll('.lang-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.lang === this.current) return;
        this.current = btn.dataset.lang;
        localStorage.setItem('lb_lang', this.current);
        this.apply();
      });
    });
  }
};

document.addEventListener('DOMContentLoaded', () => I18N.init());
