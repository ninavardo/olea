/**
 * Local studio photos live in /public/photos (named by service).
 * Gallery shots live in /public/photos/gallery (unique, no duplicates).
 */

export type SiteImage = {
  src: string
  alt: string
  width?: number
  height?: number
}

const photos = {
  injections: '/photos/injections.jpg',
  laser: '/photos/laser.png',
  lashesBrows: '/photos/lashes_brows.jpg',
  manicure: '/photos/manicure.jpg',
} as const

const gallery = {
  laserLegs: '/photos/gallery/laser-legs.png',
  nailsFinished: '/photos/gallery/nails-finished.png',
  massage: '/photos/gallery/massage.jpg',
  injectionsClinic: '/photos/gallery/injections-clinic.jpg',
  brows: '/photos/gallery/brows.jpg',
  manicureProcess: '/photos/gallery/manicure-process.jpg',
  injectionsLips: '/photos/gallery/injections-lips.jpg',
  laserCloseup: '/photos/gallery/laser-closeup.jpg',
} as const

export const images = {
  hero: {
    src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=2000&q=80',
    alt: 'Calm facial treatment in soft studio light',
    width: 2000,
    height: 1333,
  },
  intro: {
    src: photos.manicure,
    alt: 'Manicure and nail care at Olea',
    width: 682,
    height: 1024,
  },
  rituals: {
    injections: {
      src: photos.injections,
      alt: 'Injections at Olea Aesthetic & Beauty',
      width: 574,
      height: 1024,
    },
    laser: {
      src: photos.laser,
      alt: 'Diode laser hair removal at Olea',
      width: 564,
      height: 845,
    },
    skincare: {
      src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
      alt: 'Skincare and aesthetic facial treatment',
      width: 900,
      height: 1100,
    },
    nails: {
      src: photos.manicure,
      alt: 'Manicure and nail care at Olea',
      width: 682,
      height: 1024,
    },
    lashes: {
      src: photos.lashesBrows,
      alt: 'Eyelashes and eyebrows at Olea',
      width: 682,
      height: 1024,
    },
    massage: {
      src: gallery.massage,
      alt: 'Relaxing massage at Olea',
      width: 682,
      height: 1024,
    },
  },
  gallery: [
    {
      src: gallery.injectionsClinic,
      alt: 'Injection treatment at Olea',
    },
    {
      src: gallery.laserLegs,
      alt: 'Diode laser hair removal at Olea',
    },
    {
      src: gallery.brows,
      alt: 'Eyebrow grooming at Olea',
    },
    {
      src: gallery.nailsFinished,
      alt: 'Manicure result at Olea',
    },
    {
      src: gallery.massage,
      alt: 'Massage at Olea',
    },
    {
      src: gallery.manicureProcess,
      alt: 'Manicure in progress at Olea',
    },
    {
      src: gallery.injectionsLips,
      alt: 'Lip injection treatment at Olea',
    },
    {
      src: gallery.laserCloseup,
      alt: 'Laser epilation close-up at Olea',
    },
    {
      src: photos.injections,
      alt: 'Injections at Olea Aesthetic & Beauty',
    },
    {
      src: photos.laser,
      alt: 'Diode laser hair removal session at Olea',
    },
    {
      src: photos.lashesBrows,
      alt: 'Eyelashes and eyebrows at Olea',
    },
    {
      src: photos.manicure,
      alt: 'Manicure and nail care at Olea',
    },
  ] as SiteImage[],
  instagram: [
    {
      src: gallery.injectionsLips,
      alt: 'Instagram: injections at Olea',
    },
    {
      src: gallery.laserCloseup,
      alt: 'Instagram: diode laser at Olea',
    },
    {
      src: gallery.brows,
      alt: 'Instagram: brows and lashes at Olea',
    },
    {
      src: gallery.nailsFinished,
      alt: 'Instagram: manicure at Olea',
    },
    {
      src: photos.injections,
      alt: 'Instagram: aesthetic injections at Olea',
    },
    {
      src: photos.laser,
      alt: 'Instagram: laser at Olea',
    },
  ] as SiteImage[],
  about: {
    story: {
      src: photos.laser,
      alt: 'Olea studio treatment space',
      width: 564,
      height: 845,
    },
  },
} as const
