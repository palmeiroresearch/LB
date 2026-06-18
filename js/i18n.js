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
  'nav.staff':        'Team',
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
  'about.desc1':        'At <strong>Lotus & Bamboo</strong> we specialize in effective muscle therapy. With deep anatomical knowledge and precise pressure, we deliver real relief from tension.',
  'about.desc2':        'It\'s not just relaxation — it\'s a technical approach to your muscle wellness. When you visit us, you leave with real, lasting relief, because we know what we\'re doing.',
  'about.pillar1':      'Certified therapeutic techniques',
  'about.pillar2':      'Natural & organic products',
  'about.pillar3':      'Atmosphere of absolute serenity',
  'about.pillar4':      'Personalized sessions',
  'about.btn':          'Explore services',
  'about.badge_cert':   'Licensed',
  'about.badge_sub':    'Massage therapists',

  /* services */
  'services.eyebrow':   'What we offer',
  'services.title':     'Our <em>therapies</em>',
  'services.intro':     'Each treatment is designed to bring your body to a state of deep restoration.',

  's1.name':     'Signature Lotus Massage & Spa Ritual',
  's1.desc':     'A restorative ritual combining a customized massage, sauna session and aromatic bubble soak, with aromatherapy and hot stones.',
  's1.duration': '120 min',
  's1.price':    '$150',
  's1.book':     'Book →',

  's2.name':     'Deep Tissue Massage',
  's2.desc':     'Relieves severe tension by reaching the muscles and connective tissue below the surface, improving range of motion.',
  's2.duration': '60 – 120 min',
  's2.price':    'From $95',
  's2.book':     'Book →',

  's3.name':     'Targeted Therapeutic Massage',
  's3.desc':     'A customized session focused on specific problem areas, combining massage with cupping, infrared light or electrotherapy.',
  's3.duration': '60 – 120 min',
  's3.price':    'From $95',
  's3.book':     'Book →',

  's4.name':     'Relaxing Massage',
  's4.desc':     'Swedish technique with firm yet gentle pressure to promote relaxation, ease muscle tension and restore wellbeing.',
  's4.duration': '30 – 120 min',
  's4.price':    'From $45',
  's4.book':     'Book →',

  's5.name':     'Couples Massage',
  's5.desc':     'Share the experience side by side. Two guests enjoy customized massages in the same room, with aromatherapy and hot stones.',
  's5.duration': '60 – 120 min',
  's5.price':    'From $160',
  's5.book':     'Book →',

  's.all_title': 'Explore all therapies',
  's.all_desc':  'Discover our full menu of bodywork, spa rituals and couples experiences.',
  's.all_link':  'View all services →',

  /* services page */
  'sv.eyebrow':     'Our full menu',
  'sv.title':       'All our <em>therapies</em>',
  'sv.intro':       'Every treatment is delivered with deep anatomical knowledge and precise technique. Book any option directly on our secure platform.',
  'sv.cat_body':    'Bodywork Services',
  'sv.cat_spa':     'Spa Services',
  'sv.cat_couples': 'Couples Services',
  'sv.spa_note':    'View full pricing and availability for each spa ritual on MassageBook.',
  'sv.inquire':     'Reserve on MassageBook ↗',
  'sv.back':        '← Back to home',
  'sv.book_label':  'Book',

  'spa1.name': 'Cocoa Glow Body Ritual',
  'spa1.desc': 'A luxurious full-body treatment combining exfoliation and deep hydration. A gentle scrub renews the skin, followed by a warm cocoa-based hydration with 100% natural ingredients and hot-towel removal.',
  'spa2.name': 'Lymphatic Drainage Massage',
  'spa2.desc': 'Gentle, rhythmic movements stimulate the lymphatic system to eliminate toxins, reduce fluid retention and improve circulation.',
  'spa3.name': 'Shirodhara',
  'spa3.desc': 'A deeply relaxing Ayurvedic therapy that calms the nervous system, reduces anxiety and insomnia, and restores mental clarity and inner peace.',
  'spa4.name': 'Luxury Celebration Spa Ritual (2.5 h)',
  'spa4.desc': 'Our ultimate premium experience: full-body massage, exfoliation, chocolate hydration, warm scalp ritual and sole renewal — with elegant décor, signature Bamboo Fizz, a charcuterie board and desserts.',
  'spa5.name': 'Couples Spa Ritual',
  'spa5.desc': 'A relaxing spa experience for two: infrared sauna, body exfoliation, chocolaterapia and a couples massage in a peaceful setting.',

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
  'gallery.cap2':    'Couples Suite',
  'gallery.cap3':    'Aromatic Soak Ritual',
  'gallery.cap4':    'Zen Garden',
  'gallery.cap5':    'Aroma Bar',
  'gallery.discover':'Discover the experience →',
  'gallery.f_sauna': 'Infrared Sauna',
  'gallery.f_bath':  'Aromatic Soak',
  'gallery.f_couples':'Couples Experience',

  /* experience detail pages */
  'dp.book':    'Reserve this experience',
  'dp.choose':  'Ways to enjoy it',
  'dp.gallery': 'A glimpse',
  'dp.back':    '← Back to home',

  'cp.eyebrow': 'Side by side',
  'cp.title':   'Couples <em>Experiences</em>',
  'cp.lead':    'Some moments are better shared. In one serene room, two guests relax together — same space, same calm, two pairs of expert hands.',
  'cp.body1':   'Our couples experiences are designed for connection: a customized massage for each person, side by side, enhanced with aromatherapy and warm stones. Perfect for anniversaries, birthdays, or simply reconnecting away from the noise of the day.',
  'cp.body2':   'Prefer the full ritual? The Couples Spa Ritual adds infrared sauna, a renewing body exfoliation and our signature chocolaterapia — a complete afternoon of shared wellness.',

  'sa.eyebrow': 'Warmth that heals',
  'sa.title':   'Infrared <em>Sauna</em>',
  'sa.lead':    'Deep, gentle heat that reaches beyond the skin — easing muscles, calming the mind and leaving the body lighter.',
  'sa.body1':   'Unlike a traditional sauna, infrared warmth penetrates the body directly at a comfortable temperature, supporting circulation, muscle recovery and deep relaxation. It is the perfect prelude to a massage, opening the body so every stroke goes further.',
  'sa.body2':   'You will find our infrared sauna woven into two of our signature rituals — one to enjoy on your own, one to share.',
  'sa.incl':    'Enjoy the sauna within these rituals',

  'ba.eyebrow': 'Dissolve the day',
  'ba.title':   'Aromatic <em>Soak Ritual</em>',
  'ba.lead':    'A warm, fragrant bubble soak by candlelight — the simplest, most luxurious way to let tension melt away.',
  'ba.body1':   'Surrounded by plants, soft light and the aroma of essential oils, the aromatic soak quiets the nervous system and prepares the body for deeper therapeutic work. It is comfort and ceremony at once.',
  'ba.body2':   'The aromatic soak is part of our Signature Lotus Massage & Spa Ritual — a complete journey of massage, sauna and soak in a single visit.',
  'ba.incl':    'Enjoy the soak within this ritual',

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
  'journal.back':       '← Back to home',
  'journal.more':       'More articles',

  'art1.lead': 'Stress settles into the body long before we notice it in the mind — tight shoulders, a shallow breath, a clenched jaw. The good news: the breath is a remote control for the nervous system, and each of these five rituals takes less than five minutes. Practise them at your desk, in traffic, or just before sleep.',
  'art1.s1_t': '1 · The calming breath (4–4–6)',
  'art1.s1_p': 'Inhale gently through the nose for four counts, hold for four, then exhale slowly for six. The extended exhale is the key — it signals the parasympathetic nervous system, the branch responsible for rest, to take over. Three rounds and your shoulders already begin to drop.',
  'art1.s2_t': '2 · Box breathing',
  'art1.s2_p': 'Inhale for four, hold for four, exhale for four, hold empty for four — as if tracing the four sides of a square. Favoured by athletes and elite forces alike, it steadies a racing mind before a meeting or a difficult conversation.',
  'art1.s3_t': '3 · The physiological sigh',
  'art1.s3_p': 'When emotion runs high, take a normal inhale through the nose, add a second short sip of air on top of it, and release everything with a long, audible exhale. Two or three of these double-inhales are the fastest known way to discharge tension in the moment.',
  'art1.s4_t': '4 · Alternate-nostril breathing',
  'art1.s4_p': 'Close the right nostril and inhale through the left; close the left and exhale through the right; then reverse. This gentle, rhythmic practice from yoga balances the mind and is wonderful when you feel scattered or overstimulated.',
  'art1.s5_t': '5 · Belly breathing for sleep',
  'art1.s5_p': 'Lying down, rest one hand on your belly and let it rise with each inhale instead of your chest. Slow the rhythm until the exhale lasts twice as long as the inhale. Within minutes the body reads the signal: it is safe to rest.',
  'art1.close': 'None of these require an app, a cushion or a spare hour — only your attention. Choose one, make it a daily ritual, and you build a baseline of calm that everyday tension can no longer easily disturb. And when the body asks for deeper release, that is exactly where our therapists come in.',

  'art2.lead': 'About to book a massage and faced with a menu of names? The choice usually comes down to two families of touch — and knowing the difference is what lets you walk out with exactly the relief you came for.',
  'art2.s1_t': 'Relaxation massage: letting the body soften',
  'art2.s1_p': 'With long, flowing strokes and firm-yet-gentle pressure, a relaxation (Swedish) massage coaxes the nervous system out of fight-or-flight. It improves circulation, eases everyday tension and leaves you floating. Choose it when what you carry is stress rather than a specific injury.',
  'art2.s2_t': 'Deep tissue: working where it\'s stuck',
  'art2.s2_p': 'Deep tissue reaches the deeper layers of muscle and the connective tissue (fascia) beneath. With slower, more deliberate pressure, it breaks up chronic knots, restores range of motion and addresses long-held patterns from posture, training or old injuries. It is more intense — and the relief is more structural.',
  'art2.s3_t': 'How to choose',
  'art2.s3_p': 'Ask yourself one question: do I want to unwind, or do I want to fix something? If you crave calm and lightness, go relaxation. If an area has been tight or painful for weeks, go deep tissue. Either way, tell your therapist where you hold tension and how it affects your day — that conversation shapes the entire session.',
  'art2.s4_t': 'Why not both?',
  'art2.s4_p': 'In practice, the best sessions rarely sit at one extreme. We often open the body with relaxing, flowing work, go deeper into the areas that need it, and close with soothing strokes. Your body is not a menu item — your treatment shouldn\'t be either.',
  'art2.close': 'Still unsure? That is precisely what our consultation is for. Tell us how you feel and we will design the session around you — not the other way around.',

  'art3.lead': 'Long before the modern spa, healers were distilling flowers, resins and roots into fragrant oils to calm the mind, lift the spirit and support the body. Aromatherapy is one of humanity\'s oldest wellness practices — and modern science is only beginning to confirm what they already sensed.',
  'art3.s1_t': 'An ancient practice',
  'art3.s1_p': 'From the temples of Egypt to the apothecaries of medieval Europe and the traditions of India and China, essential oils have been woven into ritual and medicine for thousands of years. Lavender for rest, frankincense for focus, citrus for vitality — these pairings were discovered through centuries of patient observation.',
  'art3.s2_t': 'The science of scent',
  'art3.s2_p': 'When you inhale an essential oil, aroma molecules travel directly to the limbic system — the part of the brain that governs emotion and memory. This is why a single breath of lavender can soften anxiety in moments, and why bright citrus can lift a heavy morning. Scent doesn\'t ask the thinking mind for permission; it goes straight to feeling.',
  'art3.s3_t': 'Oils we reach for',
  'art3.s3_p': 'Lavender and chamomile to quiet a busy mind; eucalyptus and peppermint to open the breath and ease tension; sweet orange and bergamot to brighten the mood; cedarwood and sandalwood to ground and centre. Each is chosen for the body in front of us — never one-size-fits-all.',
  'art3.s4_t': 'How we use it',
  'art3.s4_p': 'In our treatments, aroma is never an afterthought. We pair carefully selected oils with touch, so the senses and the body move toward calm together — a deeper, more complete relaxation than either could reach alone. It is the difference between a massage and a ritual.',
  'art3.close': 'Ready to experience it? Every session at Lotus & Bamboo can be tailored with the aromas your body needs most that day.',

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

  /* staff page */
  'st.eyebrow': 'Our team',
  'st.title':   'The hands behind <em>your relief</em>',
  'st.intro':   'Licensed therapists who blend deep anatomical knowledge with genuine, attentive care.',
  'st.back':    '← Back to home',
  'st1.name':    'Antonio Morejón',
  'st1.role':    'Licensed Massage Therapist',
  'st1.license': 'License · VA 0019020873',
  'st1.bio1':    'With over 6 years of experience in the wellness and massage therapy industry, Antonio has dedicated his career to helping clients achieve relaxation, recovery and overall well-being. He has refined his techniques in prestigious luxury spas, developing a personalized approach tailored to each client.',
  'st1.bio2':    'He specializes in therapeutic, deep tissue and relaxation massage, plus customized treatments to relieve muscle tension, reduce stress and promote physical recovery. Known for his intuitive touch and deep understanding of the body, Antonio creates a welcoming, restorative experience for every guest.',
  'st2.name':    'María Victoria (Vicky) Z.',
  'st2.role':    'Licensed Massage Therapist',
  'st2.license': 'Licenses · VA 0019020626 · FL 102736',
  'st2.bio1':    'A licensed massage therapist with over 8 years of hands-on experience, specializing in deep tissue, muscle recovery and therapeutic bodywork.',
  'st2.bio2':    'Her approach focuses on understanding the body\'s structure to deliver effective, intentional relief while promoting long-term muscular health.',

  /* booking */
  'book.eyebrow': 'Reservations',
  'book.title':   'Your wellness<br/><em>session awaits you</em>',
  'book.desc':    'Booking is quick and secure through our online platform. Choose your treatment and time — we\'ll take care of the rest.',
  'book.cta_title': 'Reserve in seconds',
  'book.cta_desc':  'Pick your service, therapist and time on our secure booking platform — confirmation is instant.',
  'book.cta_f1':    'Real-time availability',
  'book.cta_f2':    'Instant confirmation',
  'book.cta_f3':    'Secure online payment',
  'book.cta_f4':    'Gift cards available',
  'book.cta_btn':   'Book on MassageBook ↗',
  'book.cta_note':  'You\'ll be redirected to MassageBook to complete your reservation safely.',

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
  'footer.tagline':      'Where science meets serenity.',
  'footer.nav_title':    'Navigation',
  'footer.srv_title':    'Services',
  'footer.cnt_title':    'Contact',
  'footer.hrs_title':    'Hours',
  'footer.hrs_weekdays': 'Monday — Closed',
  'footer.hrs_saturday': 'Tuesday – Sunday — By appointment only',
  'footer.hrs_sunday':   'Book online anytime ↗',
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
  'nav.staff':        'Equipo',
  'nav.testimonials': 'Testimonios',
  'nav.contact':      'Contacto',
  'nav.book':         'Reservar',

  /* hero */
  'hero.eyebrow':     'Bienestar · Restauración · Equilibrio',
  'hero.title':       'Donde el cuerpo<br/><em>encuentra su paz</em>',
  'hero.subtitle':    'Terapia muscular y masajes que unen técnicas ancestrales<br class="br-d"/> con ciencia moderna para devolverte el equilibrio.',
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
  'about.desc1':      'En <strong>Lotus & Bamboo</strong> nos especializamos en terapia muscular efectiva. Con un profundo conocimiento anatómico y presión precisa, brindamos un alivio real de la tensión.',
  'about.desc2':      'No es solo relajación: es un enfoque técnico para el bienestar de tus músculos. Cuando nos visitas, te vas con un alivio real y duradero, porque sabemos lo que hacemos.',
  'about.pillar1':    'Técnicas terapéuticas certificadas',
  'about.pillar2':    'Productos naturales y orgánicos',
  'about.pillar3':    'Ambiente de serenidad absoluta',
  'about.pillar4':    'Sesiones personalizadas',
  'about.btn':        'Explorar servicios',
  'about.badge_cert': 'Licenciados',
  'about.badge_sub':  'Terapeutas de masaje',

  /* services */
  'services.eyebrow': 'Lo que ofrecemos',
  'services.title':   'Nuestras <em>terapias</em>',
  'services.intro':   'Cada tratamiento está diseñado para llevar tu cuerpo a un estado de restauración profunda.',

  's1.name':     'Ritual Insignia Lotus de Masaje y Spa',
  's1.desc':     'Un ritual restaurador que combina masaje personalizado, sesión de sauna y baño aromático de burbujas, con aromaterapia y piedras calientes.',
  's1.duration': '120 min',
  's1.price':    '$150',
  's1.book':     'Reservar →',

  's2.name':     'Masaje de Tejido Profundo',
  's2.desc':     'Alivia la tensión severa alcanzando los músculos y el tejido conectivo bajo la superficie, mejorando el rango de movimiento.',
  's2.duration': '60 – 120 min',
  's2.price':    'Desde $95',
  's2.book':     'Reservar →',

  's3.name':     'Masaje Terapéutico Focalizado',
  's3.desc':     'Sesión personalizada enfocada en zonas problemáticas específicas, combinando masaje con ventosas, luz infrarroja o electroterapia.',
  's3.duration': '60 – 120 min',
  's3.price':    'Desde $95',
  's3.book':     'Reservar →',

  's4.name':     'Masaje Relajante',
  's4.desc':     'Técnica sueca con presión firme pero suave para promover la relajación, aliviar la tensión muscular y restaurar el bienestar.',
  's4.duration': '30 – 120 min',
  's4.price':    'Desde $45',
  's4.book':     'Reservar →',

  's5.name':     'Masaje en Pareja',
  's5.desc':     'Comparte la experiencia lado a lado. Dos personas disfrutan masajes personalizados en la misma sala, con aromaterapia y piedras calientes.',
  's5.duration': '60 – 120 min',
  's5.price':    'Desde $160',
  's5.book':     'Reservar →',

  's.all_title': 'Explora todas las terapias',
  's.all_desc':  'Descubre nuestro menú completo de masajes, rituales de spa y experiencias en pareja.',
  's.all_link':  'Ver todos los servicios →',

  /* services page */
  'sv.eyebrow':     'Nuestro menú completo',
  'sv.title':       'Todas nuestras <em>terapias</em>',
  'sv.intro':       'Cada tratamiento se realiza con profundo conocimiento anatómico y técnica precisa. Reserva cualquier opción directamente en nuestra plataforma segura.',
  'sv.cat_body':    'Servicios de Masaje',
  'sv.cat_spa':     'Servicios de Spa',
  'sv.cat_couples': 'Servicios en Pareja',
  'sv.spa_note':    'Consulta precios y disponibilidad de cada ritual de spa en MassageBook.',
  'sv.inquire':     'Reservar en MassageBook ↗',
  'sv.back':        '← Volver al inicio',
  'sv.book_label':  'Reservar',

  'spa1.name': 'Ritual Corporal Cocoa Glow',
  'spa1.desc': 'Un lujoso tratamiento corporal completo que combina exfoliación e hidratación profunda. Una suave exfoliación renueva la piel, seguida de una hidratación tibia a base de cacao con ingredientes 100% naturales y retiro con toalla caliente.',
  'spa2.name': 'Masaje de Drenaje Linfático',
  'spa2.desc': 'Movimientos suaves y rítmicos que estimulan el sistema linfático para eliminar toxinas, reducir la retención de líquidos y mejorar la circulación.',
  'spa3.name': 'Shirodhara',
  'spa3.desc': 'Una terapia ayurvédica profundamente relajante que calma el sistema nervioso, reduce la ansiedad y el insomnio, y restaura la claridad mental y la paz interior.',
  'spa4.name': 'Ritual de Spa Celebración de Lujo (2.5 h)',
  'spa4.desc': 'Nuestra experiencia premium definitiva: masaje corporal completo, exfoliación, hidratación de chocolate, ritual de cuero cabelludo y renovación de pies — con decoración elegante, Bamboo Fizz de la casa, tabla de quesos y postres.',
  'spa5.name': 'Ritual de Spa en Pareja',
  'spa5.desc': 'Una relajante experiencia de spa para dos: sauna infrarroja, exfoliación corporal, chocolaterapia y un masaje en pareja en un ambiente tranquilo.',

  /* experience strip */
  'exp.title': 'Una experiencia diseñada<br/><em>para todos los sentidos</em>',
  'exp.desc':  'Desde el momento en que cruzas nuestra puerta, cada detalle está pensado para llevarte a un estado de paz absoluta.',
  'exp.btn':   'Reserva ahora',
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
  'gallery.cap2':    'Suite para Parejas',
  'gallery.cap3':    'Ritual de Baño Aromático',
  'gallery.cap4':    'Jardín Zen',
  'gallery.cap5':    'Barra de Aromas',
  'gallery.discover':'Descubre la experiencia →',
  'gallery.f_sauna': 'Sauna Infrarroja',
  'gallery.f_bath':  'Baño Aromático',
  'gallery.f_couples':'Experiencia en Pareja',

  /* experience detail pages */
  'dp.book':    'Reserva esta experiencia',
  'dp.choose':  'Formas de disfrutarla',
  'dp.gallery': 'Un vistazo',
  'dp.back':    '← Volver al inicio',

  'cp.eyebrow': 'Lado a lado',
  'cp.title':   'Experiencias <em>en Pareja</em>',
  'cp.lead':    'Hay momentos que se disfrutan más en compañía. En una misma sala serena, dos personas se relajan juntas: el mismo espacio, la misma calma, dos pares de manos expertas.',
  'cp.body1':   'Nuestras experiencias en pareja están pensadas para reconectar: un masaje personalizado para cada quien, lado a lado, realzado con aromaterapia y piedras calientes. Perfectas para aniversarios, cumpleaños o simplemente para reencontrarse lejos del ruido del día.',
  'cp.body2':   '¿Prefieres el ritual completo? El Ritual de Spa en Pareja suma sauna infrarroja, una exfoliación corporal renovadora y nuestra chocolaterapia de la casa: una tarde entera de bienestar compartido.',

  'sa.eyebrow': 'Calor que sana',
  'sa.title':   'Sauna <em>Infrarroja</em>',
  'sa.lead':    'Un calor profundo y suave que va más allá de la piel: afloja los músculos, calma la mente y deja el cuerpo más ligero.',
  'sa.body1':   'A diferencia de una sauna tradicional, el calor infrarrojo penetra el cuerpo directamente a una temperatura cómoda, favoreciendo la circulación, la recuperación muscular y una relajación profunda. Es el preludio perfecto de un masaje: abre el cuerpo para que cada movimiento llegue más lejos.',
  'sa.body2':   'Encontrarás nuestra sauna infrarroja integrada en dos de nuestros rituales insignia: uno para disfrutar a solas y otro para compartir.',
  'sa.incl':    'Disfruta la sauna dentro de estos rituales',

  'ba.eyebrow': 'Disuelve el día',
  'ba.title':   'Ritual de <em>Baño Aromático</em>',
  'ba.lead':    'Un baño tibio y aromático de burbujas a la luz de las velas: la forma más sencilla y lujosa de dejar que la tensión se derrita.',
  'ba.body1':   'Rodeado de plantas, luz suave y el aroma de los aceites esenciales, el baño aromático aquieta el sistema nervioso y prepara el cuerpo para un trabajo terapéutico más profundo. Es confort y ceremonia a la vez.',
  'ba.body2':   'El baño aromático forma parte de nuestro Ritual Insignia Lotus de Masaje y Spa: un recorrido completo de masaje, sauna y baño en una sola visita.',
  'ba.incl':    'Disfruta el baño dentro de este ritual',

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
  'journal.back':       '← Volver al inicio',
  'journal.more':       'Más artículos',

  'art1.lead': 'El estrés se instala en el cuerpo mucho antes de que lo notemos en la mente: los hombros tensos, la respiración corta, la mandíbula apretada. La buena noticia es que la respiración funciona como un mando a distancia del sistema nervioso, y cada uno de estos cinco rituales toma menos de cinco minutos. Practícalos en tu escritorio, en el tráfico o justo antes de dormir.',
  'art1.s1_t': '1 · La respiración que calma (4–4–6)',
  'art1.s1_p': 'Inhala suave por la nariz durante cuatro tiempos, sostén cuatro y exhala despacio durante seis. La clave está en alargar la exhalación: le avisa al sistema nervioso parasimpático —el que se encarga del descanso— que tome el control. Con tres rondas, los hombros ya empiezan a soltarse.',
  'art1.s2_t': '2 · Respiración en caja',
  'art1.s2_p': 'Inhala cuatro, sostén cuatro, exhala cuatro y mantén los pulmones vacíos otros cuatro, como si recorrieras los cuatro lados de un cuadrado. La usan desde atletas hasta cuerpos de élite: serena la mente acelerada antes de una reunión o una conversación difícil.',
  'art1.s3_t': '3 · El suspiro fisiológico',
  'art1.s3_p': 'Cuando la emoción se desborda, toma una inhalación normal por la nariz, añade encima un segundo sorbo corto de aire y suéltalo todo con una exhalación larga y audible. Dos o tres de estas inhalaciones dobles son la manera más rápida que se conoce de descargar la tensión al instante.',
  'art1.s4_t': '4 · Respiración alterna por las fosas nasales',
  'art1.s4_p': 'Tapa la fosa derecha e inhala por la izquierda; tapa la izquierda y exhala por la derecha; luego invierte. Esta práctica suave y rítmica que viene del yoga equilibra la mente y se siente de maravilla cuando andas disperso o sobreestimulado.',
  'art1.s5_t': '5 · Respiración abdominal para dormir',
  'art1.s5_p': 'Acostado, apoya una mano sobre el vientre y deja que se eleve con cada inhalación, en lugar del pecho. Ve frenando el ritmo hasta que la exhalación dure el doble que la inhalación. En pocos minutos el cuerpo capta el mensaje: es seguro descansar.',
  'art1.close': 'Ninguno de estos rituales necesita una app, un cojín ni una hora libre: basta tu atención. Elige uno, conviértelo en un hábito diario y construirás una calma de base que la tensión del día a día ya no logrará alterar con facilidad. Y cuando el cuerpo pida un alivio más profundo, ahí es donde entran nuestros terapeutas.',

  'art2.lead': '¿A punto de reservar un masaje y te encuentras con una lista de nombres? La decisión casi siempre se reduce a dos familias de tacto, y entender la diferencia es lo que hace que salgas con justo el alivio que viniste a buscar.',
  'art2.s1_t': 'Masaje relajante: dejar que el cuerpo se afloje',
  'art2.s1_p': 'Con movimientos largos y fluidos y una presión firme pero amable, el masaje relajante (sueco) saca al sistema nervioso del estado de alerta. Mejora la circulación, alivia la tensión del día a día y te deja flotando. Elígelo cuando lo que cargas es estrés y no una lesión puntual.',
  'art2.s2_t': 'Tejido profundo: trabajar donde se atascó',
  'art2.s2_p': 'El tejido profundo llega a las capas más hondas del músculo y a la fascia que hay debajo. Con una presión más lenta e intencionada, deshace nudos crónicos, devuelve rango de movimiento y atiende patrones antiguos de postura, entrenamiento o viejas lesiones. Es más intenso, y el alivio es más estructural.',
  'art2.s3_t': 'Cómo elegir',
  'art2.s3_p': 'Hazte una sola pregunta: ¿quiero desconectar o quiero resolver algo? Si lo que anhelas es calma y ligereza, ve por el relajante. Si una zona lleva semanas tensa o dolorida, ve por el tejido profundo. En cualquier caso, cuéntale a tu terapeuta dónde acumulas la tensión y cómo afecta tu día: esa conversación le da forma a toda la sesión.',
  'art2.s4_t': '¿Y por qué no ambos?',
  'art2.s4_p': 'En la práctica, las mejores sesiones rara vez se quedan en un solo extremo. Solemos abrir el cuerpo con trabajo relajante y fluido, profundizar después en las zonas que lo piden y cerrar con movimientos suaves. Tu cuerpo no es un punto de un menú; tu tratamiento tampoco debería serlo.',
  'art2.close': '¿Aún con dudas? Para eso existe nuestra consulta inicial. Cuéntanos cómo te sientes y diseñamos la sesión a tu medida, no al revés.',

  'art3.lead': 'Mucho antes del spa moderno, los sanadores ya destilaban flores, resinas y raíces en aceites aromáticos para calmar la mente, levantar el ánimo y acompañar al cuerpo. La aromaterapia es una de las prácticas de bienestar más antiguas de la humanidad, y la ciencia moderna apenas empieza a confirmar lo que ellos ya intuían.',
  'art3.s1_t': 'Una práctica milenaria',
  'art3.s1_p': 'Desde los templos de Egipto hasta las boticas de la Europa medieval y las tradiciones de India y China, los aceites esenciales han sido parte del ritual y la medicina durante miles de años. Lavanda para descansar, incienso para concentrarse, cítricos para la vitalidad: esas combinaciones se descubrieron tras siglos de observación paciente.',
  'art3.s2_t': 'La ciencia del aroma',
  'art3.s2_p': 'Cuando inhalas un aceite esencial, las moléculas del aroma viajan directo al sistema límbico, la zona del cerebro que gobierna la emoción y la memoria. Por eso una sola bocanada de lavanda puede suavizar la ansiedad en segundos, y un cítrico luminoso puede alegrar una mañana pesada. El aroma no le pide permiso a la mente racional: va directo a lo que sientes.',
  'art3.s3_t': 'Los aceites a los que recurrimos',
  'art3.s3_p': 'Lavanda y manzanilla para aquietar una mente ocupada; eucalipto y menta para abrir la respiración y soltar la tensión; naranja dulce y bergamota para iluminar el ánimo; cedro y sándalo para enraizar y centrar. Cada uno se elige para el cuerpo que tenemos enfrente, nunca una receta igual para todos.',
  'art3.s4_t': 'Cómo lo usamos',
  'art3.s4_p': 'En nuestros tratamientos, el aroma nunca es un detalle de último momento. Combinamos aceites cuidadosamente elegidos con el tacto, para que los sentidos y el cuerpo avancen juntos hacia la calma: una relajación más honda y completa de la que cualquiera lograría por separado. Es la diferencia entre un masaje y un ritual.',
  'art3.close': '¿Quieres vivirlo? Cada sesión en Lotus & Bamboo puede personalizarse con los aromas que tu cuerpo más necesite ese día.',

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
  'news.success':     '¡Bienvenido! ✓',

  /* staff page */
  'st.eyebrow': 'Nuestro equipo',
  'st.title':   'Las manos detrás de <em>tu alivio</em>',
  'st.intro':   'Terapeutas licenciados que combinan un profundo conocimiento anatómico con un cuidado genuino y atento.',
  'st.back':    '← Volver al inicio',
  'st1.name':    'Antonio Morejón',
  'st1.role':    'Terapeuta de Masaje Licenciado',
  'st1.license': 'Licencia · VA 0019020873',
  'st1.bio1':    'Con más de 6 años de experiencia en la industria del bienestar y el masaje, Antonio ha dedicado su carrera a ayudar a sus clientes a lograr relajación, recuperación y bienestar integral. Ha perfeccionado sus técnicas en prestigiosos spas de lujo, desarrollando un enfoque personalizado para cada cliente.',
  'st1.bio2':    'Se especializa en masaje terapéutico, de tejido profundo y relajante, además de tratamientos personalizados para aliviar la tensión muscular, reducir el estrés y favorecer la recuperación física. Reconocido por su tacto intuitivo y profundo conocimiento del cuerpo, crea una experiencia acogedora y restauradora para cada huésped.',
  'st2.name':    'María Victoria (Vicky) Z.',
  'st2.role':    'Terapeuta de Masaje Licenciada',
  'st2.license': 'Licencias · VA 0019020626 · FL 102736',
  'st2.bio1':    'Terapeuta de masaje licenciada con más de 8 años de experiencia práctica, especializada en tejido profundo, recuperación muscular y trabajo corporal terapéutico.',
  'st2.bio2':    'Su enfoque se centra en comprender la estructura del cuerpo para brindar un alivio efectivo e intencional, promoviendo la salud muscular a largo plazo.',

  /* booking */
  'book.eyebrow': 'Reservaciones',
  'book.title':   'Tu sesión de<br/><em>bienestar te espera</em>',
  'book.desc':    'Reservar es rápido y seguro a través de nuestra plataforma en línea. Elige tu tratamiento y horario — nosotros nos encargamos del resto.',
  'book.cta_title': 'Reserva en segundos',
  'book.cta_desc':  'Elige tu servicio, terapeuta y horario en nuestra plataforma de reservas segura — la confirmación es inmediata.',
  'book.cta_f1':    'Disponibilidad en tiempo real',
  'book.cta_f2':    'Confirmación instantánea',
  'book.cta_f3':    'Pago en línea seguro',
  'book.cta_f4':    'Tarjetas de regalo disponibles',
  'book.cta_btn':   'Reservar en MassageBook ↗',
  'book.cta_note':  'Serás redirigido a MassageBook para completar tu reserva de forma segura.',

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
  'footer.tagline':      'Donde la ciencia se encuentra con la serenidad.',
  'footer.nav_title':    'Navegación',
  'footer.srv_title':    'Servicios',
  'footer.cnt_title':    'Contacto',
  'footer.hrs_title':    'Horarios',
  'footer.hrs_weekdays': 'Lunes — Cerrado',
  'footer.hrs_saturday': 'Martes a Domingo — Solo con cita previa',
  'footer.hrs_sunday':   'Reserva en línea cuando quieras ↗',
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
