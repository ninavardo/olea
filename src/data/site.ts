import { images } from './images'

/** Official Olea logo (transparent PNG). */
export const LOGO_SRC = '/brand/logo.png'

export type Lang = 'en' | 'ka' | 'ru'
export type Theme = 'light' | 'dark'

export const siteMeta = {
  name: 'Olea',
  fullName: 'Olea Aesthetic & Beauty',
  logoSrc: LOGO_SRC,
  logoReady: true,

  social: {
    instagram: {
      handle: '@the_olea_',
      href: 'https://www.instagram.com/the_olea_/',
    },
    facebook: {
      href: 'https://www.facebook.com/p/OLEA-61582363402228/',
    },
  },

  contact: {
    addressLine1: 'Tbilisi',
    addressLine2: '3b Kaspi St',
    addressQuery: 'OLEA, 3b Kaspi St, Tbilisi',
    lat: 41.688284,
    lng: 44.8312324,
    mapsUrl:
      'https://www.google.com/maps/place/OLEA/@41.6883406,44.8313469,245m/data=!3m1!1e3!4m15!1m8!3m7!1s0x40440c53a502eaab:0x5a0826c5db579dc6!2s3b+Kaspi+St,+T%27bilisi!3b1!8m2!3d41.6884733!4d44.831174!16s%2Fg%2F1ptw40f8f!3m5!1s0x40440d00257f1747:0xcdc03b08cee4a9e3!8m2!3d41.688284!4d44.8312324!16s%2Fg%2F11z83ssw_h?entry=ttu',
    phoneDisplay: '577 65 22 44',
    phoneHref: 'tel:+995577652244',
    rating: 5,
    ratingMax: 5,
  },


  rituals: [
    { id: 'injections', image: images.rituals.injections, to: '/treatments#injections' },
    { id: 'laser', image: images.rituals.laser, to: '/treatments#laser' },
    { id: 'skincare', image: images.rituals.skincare, to: '/treatments#skincare' },
    { id: 'nails', image: images.rituals.nails, to: '/treatments#nails' },
    { id: 'lashes', image: images.rituals.lashes, to: '/treatments#lashes' },
    { id: 'massage', image: images.rituals.massage, to: '/treatments#massage' },
  ],


  galleryImages: images.gallery,
  homeGalleryImages: images.gallery.slice(0, 10),
  instagramImages: images.instagram,
  heroImage: images.hero,
  introImage: images.intro,
  aboutImage: images.about.story,
} as const

type Copy = {
  nav: { label: string; to: string }[]
  skipToContent: string
  themeLight: string
  themeDark: string
  langEn: string
  langKa: string
  langRu: string
  contact: {
    addressLine1: string
    addressLine2: string
    hours: { days: string; time: string }[]
    ratingLabel: string
  }
  social: { instagram: string; facebook: string }
  home: {
    hero: {
      line1: string
      line2: string
      subline: string
      primaryCta: string
      secondaryCta: string
    }
    intro: { eyebrow: string; heading: string; body: string; cta: string }
    ritualsHeading: { eyebrow: string; title: string; subtitle: string }
    statement: string
    galleryHeading: { eyebrow: string; title: string; linkLabel: string }
    testimonialsHeading: { eyebrow: string; title: string }
    instagramHeading: { eyebrow: string; title: string }
    visitHeading: { eyebrow: string; title: string }
    contactCta: string
  }
  rituals: Record<string, { name: string }>
  treatmentsPage: {
    eyebrow: string
    title: string
    subtitle: string
    readyTitle: string
  }
  testimonials: { id: string; quote: string; name: string }[]
  about: {
    title: string
    storyHeading: string
    story: string[]
    philosophyHeading: string
    philosophy: string
    values: { title: string; body: string }[]
  }
  contactPage: {
    title: string
    intro: string
    studio: string
    dmHint: string
    writeToUs: string
    formNote: string
    name: string
    email: string
    message: string
    send: string
    thankYou: string
    formSuccess: string
    backHome: string
    errors: { name: string; email: string; emailInvalid: string; message: string }
  }
  galleryPage: { title: string; intro: string; eyebrow: string }
  map: { title: string; loadHint: string; directions: string }
  footer: {
    blurb: string
    visit: string
    explore: string
    copyright: string
    quickLinks: { label: string; to: string }[]
  }
  notFound: {
    code: string
    title: string
    body: string
    home: string
  }
  pages: Record<string, { title: string }>
}

const en: Copy = {
  nav: [
    { label: 'Treatments', to: '/treatments' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ],
  skipToContent: 'Skip to content',
  themeLight: 'Light mode',
  themeDark: 'Dark mode',
  langEn: 'English',
  langKa: 'Georgian',
  langRu: 'Russian',
  contact: {
    addressLine1: 'Tbilisi',
    addressLine2: '3b Kaspi St',
    hours: [{ days: 'Monday - Sunday', time: '10:00 AM - 9:00 PM' }],
    ratingLabel: '5/5 from early client reviews',
  },
  social: {
    instagram: '@the_olea_',
    facebook: 'Facebook',
  },
  home: {
    hero: {
      line1: 'Aesthetic & Beauty',
      line2: 'Your beauty space',
      subline: 'Trusted hands. Visible results',
      primaryCta: 'Contact us',
      secondaryCta: 'View treatments',
    },
    intro: {
      eyebrow: 'Olea',
      heading: 'A quiet studio for real results.',
      body: 'Olea Aesthetic & Beauty is a small studio in Tbilisi. We focus on injections, diode laser hair removal, skincare, manicure and nail care, lashes and brows, and massage - clear work, no rush.',
      cta: 'Our story',
    },
    ritualsHeading: {
      eyebrow: 'Services',
      title: 'What we offer',
      subtitle: 'Six focused categories. Choose what you need.',
    },
    statement: 'Clean work. Honest advice. Beauty without the rush.',
    galleryHeading: {
      eyebrow: 'Gallery',
      title: 'Inside the studio',
      linkLabel: 'View all',
    },
    testimonialsHeading: {
      eyebrow: 'Reviews',
      title: 'What our clients say',
    },
    instagramHeading: {
      eyebrow: 'Follow us',
      title: 'On Instagram',
    },
    visitHeading: {
      eyebrow: 'Visit',
      title: 'Find us',
    },
    contactCta: 'Contact us',
  },
  rituals: {
    injections: { name: 'Injections' },
    laser: { name: 'Laser Hair Removal (Diode)' },
    skincare: { name: 'Skincare and Aesthetic Treatments' },
    nails: { name: 'Manicure and Nail Care' },
    lashes: { name: 'Eyelashes and Eyebrows' },
    massage: { name: 'Massage' },
  },
  treatmentsPage: {
    eyebrow: 'Menu',
    title: 'Treatments',
    subtitle: 'What we offer at Olea in Tbilisi.',
    readyTitle: 'Want to visit us?',
  },
  testimonials: [
    {
      id: 't1',
      quote:
        'I came for a facial cleanse and left with clear advice and soft, calm skin. The studio feels quiet and careful.',
      name: 'Nino M.',
    },
    {
      id: 't2',
      quote:
        'Laser sessions are quick and professional. They explained everything before we started - no pressure, just good work.',
      name: 'ANA.D',
    },
    {
      id: 't3',
      quote:
        'My manicure lasted beautifully, and the brow lamination looked natural. I plan to try the relaxing massage next.',
      name: 'Tamar L.',
    },
  ],
  about: {
    title: 'About Olea',
    storyHeading: 'Named for the olive tree',
    story: [
      'Olea is an aesthetic and beauty studio in Tbilisi, on Kaspi Street.',
      'We keep the menu focused: injections, diode laser, skincare, nails, lashes and brows, and massage.',
      'The name comes from the olive tree - steady growth and quiet strength. That is the pace we work at.',
    ],
    philosophyHeading: 'How we work',
    philosophy:
      'Clear procedures. Careful technique. Honest recommendations - only what you need.',
    values: [
      {
        title: 'Care',
        body: 'We take time with each guest and each step of the treatment.',
      },
      {
        title: 'Clarity',
        body: 'You hear what we recommend and why - in plain language.',
      },
      {
        title: 'Calm',
        body: 'A small studio where you can slow down and feel comfortable.',
      },
    ],
  },
  contactPage: {
    title: 'Contact',
    intro: 'Write to us, call, or visit the studio on Kaspi Street.',
    studio: 'Studio',
    dmHint: 'Or DM us on Instagram or Facebook.',
    writeToUs: 'Write to us',
    formNote:
      'This form stays on your device. For a real message, call 577 65 22 44.',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send message',
    thankYou: 'Thank you',
    formSuccess:
      'Thank you. Nothing was sent from this page. Please call 577 65 22 44.',
    backHome: 'Back to home',
    errors: {
      name: 'Please enter your name.',
      email: 'Please enter your email.',
      emailInvalid: 'Please enter a valid email.',
      message: 'Please write a short message (at least 10 characters).',
    },
  },
  galleryPage: {
    eyebrow: 'Studio',
    title: 'Gallery',
    intro: 'Nails, lashes, facial care, massage, and the calm mood of Olea.',
  },
  map: {
    title: 'Map',
    loadHint: 'Tap to load the map for 3b Kaspi St, Tbilisi',
    directions: 'Get directions',
  },
  footer: {
    blurb: 'Olea Aesthetic & Beauty studio in Tbilisi - calm care on Kaspi Street.',
    visit: 'Visit',
    explore: 'Explore',
    copyright: `© ${new Date().getFullYear()} Olea Aesthetic & Beauty. All rights reserved.`,
    quickLinks: [
      { label: 'Treatments', to: '/treatments' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  notFound: {
    code: '404',
    title: 'Page not found',
    body: 'This page does not exist. Go home or contact us.',
    home: 'Back to home',
  },
  pages: {
    home: { title: 'Olea Aesthetic & Beauty - Tbilisi' },
    treatments: { title: 'Treatments - Olea' },
    gallery: { title: 'Gallery - Olea' },
    about: { title: 'About - Olea' },
    contact: { title: 'Contact - Olea' },
    notFound: { title: 'Page not found - Olea' },
  },
}

const ka: Copy = {
  nav: [
    { label: 'პროცედურები', to: '/treatments' },
    { label: 'გალერეა', to: '/gallery' },
    { label: 'ჩვენ შესახებ', to: '/about' },
    { label: 'კონტაქტი', to: '/contact' },
  ],
  skipToContent: 'მთავარ კონტენტზე გადასვლა',
  themeLight: 'ნათელი თემა',
  themeDark: 'მუქი თემა',
  langEn: 'ინგლისური',
  langKa: 'ქართული',
  langRu: 'რუსული',
  contact: {
    addressLine1: 'თბილისი',
    addressLine2: 'კასპის ქუჩა 3ბ',
    hours: [{ days: 'ორშაბათი - კვირა', time: '10:00 - 21:00' }],
    ratingLabel: '5/5 მომხმარებელთა პირველ შეფასებებზე დაყრდნობით',
  },
  social: {
    instagram: '@the_olea_',
    facebook: 'Facebook',
  },
  home: {
    hero: {
      line1: 'ესთეტიკა და სილამაზე',
      line2: 'Your beauty space',
      subline: 'Trusted hands. Visible results',
      primaryCta: 'დაგვიკავშირდით',
      secondaryCta: 'პროცედურების ნახვა',
    },
    intro: {
      eyebrow: 'Olea',
      heading: 'A quiet studio for real results.',
      body: 'ოლეა (Olea Aesthetic & Beauty) - პატარა სილამაზის სტუდია თბილისში, სადაც გთავაზობთ საინექციო პროცედურებს, დიოდურ ლაზერულ ეპილაციას, კანის მოვლას, მანიკიურსა და ფრჩხილების მოვლას, წამწამებისა და წარბების მომსახურებას, ასევე მასაჟს. ჩვენთვის მნიშვნელოვანია ხარისხიანი მომსახურება, ყურადღება და თითოეული პროცედურის მშვიდ გარემოში ჩატარება.',
      cta: 'ჩვენი ისტორია',
    },
    ritualsHeading: {
      eyebrow: 'Services',
      title: 'ჩვენი მომსახურება',
      subtitle:
        'ექვსი ძირითადი მიმართულება - შეარჩიეთ თქვენთვის სასურველი მომსახურება.',
    },
    statement: 'სისუფთავე, გულწრფელი რჩევები და სილამაზე აუჩქარებლად.',
    galleryHeading: {
      eyebrow: 'Gallery',
      title: 'სტუდიის გარემო',
      linkLabel: 'ყველას ნახვა',
    },
    testimonialsHeading: {
      eyebrow: 'Reviews',
      title: 'რას ამბობენ ჩვენი მომხმარებლები',
    },
    instagramHeading: {
      eyebrow: 'გამოგვყევით',
      title: 'Instagram-ზე',
    },
    visitHeading: {
      eyebrow: 'Visit',
      title: 'გვეწვიეთ',
    },
    contactCta: 'დაგვიკავშირდით',
  },
  rituals: {
    injections: { name: 'ინექციური პროცედურები' },
    laser: { name: 'დიოდური ლაზერული ეპილაცია' },
    skincare: { name: 'კანის მოვლა და ესთეტიკური პროცედურები' },
    nails: { name: 'მანიკიური და ფრჩხილების მოვლა' },
    lashes: { name: 'წამწამებისა და წარბების მოვლა' },
    massage: { name: 'მასაჟი' },
  },
  treatmentsPage: {
    eyebrow: 'მენიუ',
    title: 'პროცედურები',
    subtitle:
      'ექვსი ძირითადი მიმართულება - შეარჩიეთ თქვენთვის სასურველი მომსახურება.',
    readyTitle: 'გსურთ ვიზიტი?',
  },
  testimonials: [
    {
      id: 't1',
      quote:
        'სახის წმენდაზე მოვედი და მივიღე დეტალური რჩევები, ჩემი კანი კი უფრო სუფთა და მშვიდი გახდა. სტუდიაში ძალიან მშვიდი და ყურადღებიანი გარემოა.',
      name: 'Nino M.',
    },
    {
      id: 't2',
      quote:
        'ლაზერული ეპილაციის პროცედურები სწრაფად და პროფესიონალურად ტარდება. პროცედურის დაწყებამდე ყველაფერი დეტალურად ამიხსნეს - ზედმეტი დაძაბულობის გარეშე, უბრალოდ ხარისხიანი მომსახურება.',
      name: 'ANA.D',
    },
    {
      id: 't3',
      quote:
        'მანიკიური ძალიან დიდხანს შემინარჩუნდა, წარბების ლამინირება კი ბუნებრივად გამოიყურებოდა. შემდეგ ჯერზე დამამშვიდებელი მასაჟის მოსინჯვასაც ვაპირებ.',
      name: 'Tamar L.',
    },
  ],
  about: {
    title: 'ჩვენ შესახებ',
    storyHeading: 'სახელი ზეთისხილის ხისგან',
    story: [
      'ოლეა (Olea Aesthetic & Beauty) - პატარა სილამაზის სტუდია თბილისში, კასპის ქუჩაზე.',
      'გთავაზობთ საინექციო პროცედურებს, დიოდურ ლაზერულ ეპილაციას, კანის მოვლას, მანიკიურსა და ფრჩხილების მოვლას, წამწამებისა და წარბების მომსახურებას, ასევე მასაჟს.',
      'სახელი მომდინარეობს ზეთისხილის ხიდან - მშვიდი ძალა და სტაბილური ზრდა. ასეთივე ტემპით ვმუშაობთ.',
    ],
    philosophyHeading: 'როგორ ვმუშაობთ',
    philosophy:
      'გასაგები პროცედურები. ფრთხილი ტექნიკა. გულწრფელი რჩევა - მხოლოდ ის, რაც გჭირდებათ.',
    values: [
      {
        title: 'ზრუნვა',
        body: 'თითოეულ სტუმარს და პროცედურის თითოეულ ეტაპს საკმარის დროს ვუთმობთ.',
      },
      {
        title: 'სიცხადე',
        body: 'გეტყვით, რას გირჩევთ და რატომ - მარტივი ენით.',
      },
      {
        title: 'სიმშვიდე',
        body: 'პატარა სტუდია, სადაც შეგიძლიათ დაისვენოთ და კომფორტულად იგრძნოთ თავი.',
      },
    ],
  },
  contactPage: {
    title: 'კონტაქტი',
    intro: 'მოგვწერეთ, დაგვირეკეთ ან გვეწვიეთ კასპის ქუჩაზე.',
    studio: 'სტუდია',
    dmHint: 'ან მოგვწერეთ Instagram-ზე ან Facebook-ზე.',
    writeToUs: 'მოგვწერეთ',
    formNote:
      'ეს ფორმა მხოლოდ თქვენს მოწყობილობაზე რჩება. რეალური შეტყობინებისთვის დაგვირეკეთ: 577 65 22 44.',
    name: 'სახელი',
    email: 'ელფოსტა',
    message: 'შეტყობინება',
    send: 'გაგზავნა',
    thankYou: 'გმადლობთ',
    formSuccess:
      'გმადლობთ. ამ გვერდიდან არაფერი გაიგზავნა. დაგვირეკეთ: 577 65 22 44.',
    backHome: 'მთავარ გვერდზე',
    errors: {
      name: 'გთხოვთ, შეიყვანოთ სახელი.',
      email: 'გთხოვთ, შეიყვანოთ ელფოსტა.',
      emailInvalid: 'გთხოვთ, შეიყვანოთ სწორი ელფოსტა.',
      message: 'გთხოვთ, დაწეროთ მოკლე შეტყობინება (მინიმუმ 10 სიმბოლო).',
    },
  },
  galleryPage: {
    eyebrow: 'სტუდია',
    title: 'გალერეა',
    intro: 'სტუდიის გარემო - მანიკიური, წარბები, კანის მოვლა, მასაჟი და Olea-ს მშვიდი განწყობა.',
  },
  map: {
    title: 'რუქა',
    loadHint: 'დააჭირეთ რუქის ჩასატვირთად - კასპის ქუჩა 3ბ, თბილისი',
    directions: 'მარშრუტის ნახვა',
  },
  footer: {
    blurb:
      'Olea Aesthetic & Beauty - სილამაზის სტუდია თბილისში, კასპის ქუჩაზე, სადაც სილამაზეზე მშვიდ გარემოში ზრუნავენ.',
    visit: 'გვეწვიეთ',
    explore: 'Explore',
    copyright: `© ${new Date().getFullYear()} Olea Aesthetic & Beauty. All rights reserved.`,
    quickLinks: [
      { label: 'პროცედურები', to: '/treatments' },
      { label: 'გალერეა', to: '/gallery' },
      { label: 'ჩვენ შესახებ', to: '/about' },
      { label: 'კონტაქტი', to: '/contact' },
    ],
  },
  notFound: {
    code: '404',
    title: 'გვერდი ვერ მოიძებნა',
    body: 'ასეთი გვერდი არ არსებობს. დაბრუნდით მთავარზე ან დაგვიკავშირდით.',
    home: 'მთავარ გვერდზე',
  },
  pages: {
    home: { title: 'Olea Aesthetic & Beauty - თბილისი' },
    treatments: { title: 'პროცედურები - Olea' },
    gallery: { title: 'გალერეა - Olea' },
    about: { title: 'ჩვენ შესახებ - Olea' },
    contact: { title: 'კონტაქტი - Olea' },
    notFound: { title: 'გვერდი ვერ მოიძებნა - Olea' },
  },
}

const ru: Copy = {
  nav: [
    { label: 'Услуги', to: '/treatments' },
    { label: 'Галерея', to: '/gallery' },
    { label: 'О нас', to: '/about' },
    { label: 'Контакты', to: '/contact' },
  ],
  skipToContent: 'Перейти к содержимому',
  themeLight: 'Светлая тема',
  themeDark: 'Тёмная тема',
  langEn: 'Английский',
  langKa: 'Грузинский',
  langRu: 'Русский',
  contact: {
    addressLine1: 'Тбилиси',
    addressLine2: 'ул. Каспи 3б',
    hours: [{ days: 'Понедельник - воскресенье', time: '10:00 - 21:00' }],
    ratingLabel: 'Оценка 5/5 - по первым отзывам клиентов',
  },
  social: {
    instagram: '@the_olea_',
    facebook: 'Facebook',
  },
  home: {
    hero: {
      line1: 'Aesthetic & Beauty',
      line2: 'Ваше пространство красоты',
      subline: 'Надёжные руки. Видимый результат.',
      primaryCta: 'Связаться с нами',
      secondaryCta: 'Смотреть услуги',
    },
    intro: {
      eyebrow: 'Olea',
      heading: 'Небольшая студия, заметный результат.',
      body: 'Olea Aesthetic & Beauty - студия в Тбилиси. Мы предлагаем инъекции, диодную лазерную эпиляцию, уход за кожей, маникюр и уход за ногтями, ресницы и брови, а также массаж - спокойная работа без спешки.',
      cta: 'Наша история',
    },
    ritualsHeading: {
      eyebrow: 'Услуги',
      title: 'Что мы предлагаем',
      subtitle: 'Шесть направлений. Выберите то, что нужно вам.',
    },
    statement: 'Чистая работа. Честный совет. Красота без спешки.',
    galleryHeading: {
      eyebrow: 'Галерея',
      title: 'В студии',
      linkLabel: 'Смотреть всё',
    },
    testimonialsHeading: {
      eyebrow: 'Отзывы',
      title: 'Что говорят клиенты',
    },
    instagramHeading: {
      eyebrow: 'Подписывайтесь',
      title: 'на Instagram',
    },
    visitHeading: {
      eyebrow: 'Визит',
      title: 'Как нас найти',
    },
    contactCta: 'Связаться с нами',
  },
  rituals: {
    injections: { name: 'Инъекции' },
    laser: { name: 'Лазерная эпиляция (диод)' },
    skincare: { name: 'Уход за кожей и эстетические процедуры' },
    nails: { name: 'Маникюр и уход за ногтями' },
    lashes: { name: 'Ресницы и брови' },
    massage: { name: 'Массаж' },
  },
  treatmentsPage: {
    eyebrow: 'Меню',
    title: 'Услуги',
    subtitle: 'Что мы предлагаем в Olea в Тбилиси.',
    readyTitle: 'Хотите записаться?',
  },
  testimonials: [
    {
      id: 't1',
      quote:
        'Пришла на чистку лица и ушла с понятными рекомендациями и спокойной, чистой кожей. В студии тихо и внимательно.',
      name: 'Нино М.',
    },
    {
      id: 't2',
      quote:
        'Лазерные процедуры быстрые и профессиональные. Всё объяснили заранее - без давления, просто хорошая работа.',
      name: 'ANA.D',
    },
    {
      id: 't3',
      quote:
        'Маникюр держался отлично, ламинирование бровей выглядело естественно. Дальше хочу попробовать массаж.',
      name: 'Тамар Л.',
    },
  ],
  about: {
    title: 'О студии Olea',
    storyHeading: 'Имя от оливкового дерева',
    story: [
      'Olea Aesthetic & Beauty - студия в Тбилиси, на улице Каспи.',
      'Меню простое и понятное: инъекции, диодная эпиляция, уход за кожей, ногти, ресницы и брови, массаж.',
      'Название связано с оливковым деревом - спокойная сила и устойчивый рост. В таком же темпе мы и работаем.',
    ],
    philosophyHeading: 'Как мы работаем',
    philosophy:
      'Понятные процедуры. Аккуратная техника. Честные рекомендации - только то, что вам нужно.',
    values: [
      {
        title: 'Забота',
        body: 'Мы уделяем время каждому гостю и каждому этапу процедуры.',
      },
      {
        title: 'Ясность',
        body: 'Вы слышите, что мы рекомендуем и почему - простыми словами.',
      },
      {
        title: 'Спокойствие',
        body: 'Небольшая студия, где можно замедлиться и почувствовать себя комфортно.',
      },
    ],
  },
  contactPage: {
    title: 'Контакты',
    intro: 'Напишите нам, позвоните или приходите в студию на улице Каспи.',
    studio: 'Студия',
    dmHint: 'Или напишите нам в Instagram или Facebook.',
    writeToUs: 'Напишите нам',
    formNote:
      'Эта форма остаётся на вашем устройстве. Для реального сообщения позвоните: 577 65 22 44.',
    name: 'Имя',
    email: 'Email',
    message: 'Сообщение',
    send: 'Отправить',
    thankYou: 'Спасибо',
    formSuccess:
      'Спасибо. С этой страницы ничего не отправлено. Позвоните: 577 65 22 44.',
    backHome: 'На главную',
    errors: {
      name: 'Пожалуйста, введите имя.',
      email: 'Пожалуйста, введите email.',
      emailInvalid: 'Пожалуйста, введите корректный email.',
      message: 'Пожалуйста, напишите короткое сообщение (не менее 10 символов).',
    },
  },
  galleryPage: {
    eyebrow: 'Студия',
    title: 'Галерея',
    intro: 'Ногти, брови, уход за лицом, массаж и спокойная атмосфера Olea.',
  },
  map: {
    title: 'Карта',
    loadHint: 'Нажмите, чтобы загрузить карту - ул. Каспи 3б, Тбилиси',
    directions: 'Маршрут',
  },
  footer: {
    blurb: 'Olea Aesthetic & Beauty - студия в Тбилиси, улица Каспи.',
    visit: 'Визит',
    explore: 'Навигация',
    copyright: `© ${new Date().getFullYear()} Olea Aesthetic & Beauty. All rights reserved.`,
    quickLinks: [
      { label: 'Услуги', to: '/treatments' },
      { label: 'Галерея', to: '/gallery' },
      { label: 'О нас', to: '/about' },
      { label: 'Контакты', to: '/contact' },
    ],
  },
  notFound: {
    code: '404',
    title: 'Страница не найдена',
    body: 'Такой страницы нет. Вернитесь на главную или свяжитесь с нами.',
    home: 'На главную',
  },
  pages: {
    home: { title: 'Olea Aesthetic & Beauty - Тбилиси' },
    treatments: { title: 'Услуги - Olea' },
    gallery: { title: 'Галерея - Olea' },
    about: { title: 'О нас - Olea' },
    contact: { title: 'Контакты - Olea' },
    notFound: { title: 'Страница не найдена - Olea' },
  },
}

export const copy: Record<Lang, Copy> = { en, ka, ru }

export function getMapsEmbedUrl(lat: number, lng: number): string {
  return `https://maps.google.com/maps?q=${lat},${lng}&z=18&ie=UTF8&iwloc=&output=embed`
}

export function getMapsDirectionsUrl(): string {
  return siteMeta.contact.mapsUrl
}

