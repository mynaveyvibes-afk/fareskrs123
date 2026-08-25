// Central manifest for every image used across the site.
// Swap a path here and it updates everywhere the image is used.
// Real resort photography lives in /public/images/{hero,gallery,accommodation,activities}/

export const heroImages = [
  '/images/hero/hero-01-exterior.jpg',
  '/images/hero/hero-02-hillside.jpg',
  '/images/hero/hero-03-sunset.jpg',
  '/images/hero/hero-04-seaview.jpg',
  '/images/hero/hero-05-sunny.jpg',
]

// Set this to a real equirectangular (2:1) panorama file path to switch
// PanoramicHero into true 360° mode via @photo-sphere-viewer/core.
// e.g. '/images/hero/360-panorama.jpg'
export const panorama360Src: string | null = null

export const galleryImages = [
  { src: '/images/gallery/gallery-01.jpg', captionKey: 'exteriorAtDusk' },
  { src: '/images/gallery/gallery-02.jpg', captionKey: 'hillsideRow' },
  { src: '/images/gallery/gallery-03.jpg', captionKey: 'sunsetOverBay' },
  { src: '/images/gallery/gallery-04.jpg', captionKey: 'seaViewTerrace' },
  { src: '/images/gallery/gallery-05.jpg', captionKey: 'gardenPathway' },
]

export interface AccommodationItem {
  id: 'exterior' | 'hillside' | 'seaview' | 'garden'
  image: string
}

export const accommodationItems: AccommodationItem[] = [
  { id: 'exterior', image: '/images/accommodation/villa-exterior.jpg' },
  { id: 'hillside', image: '/images/accommodation/villa-hillside.jpg' },
  { id: 'seaview', image: '/images/accommodation/villa-seaview.jpg' },
  { id: 'garden', image: '/images/accommodation/villa-garden.jpg' },
]

// Activity photos have not been supplied yet. Drop files into
// /public/images/activities/ using these exact names and the
// placeholder gradient card is automatically replaced by the photo.
export interface ActivityItem {
  id:
    | 'horseRiding'
    | 'scubaDiving'
    | 'swimming'
    | 'quads'
    | 'motorcycles'
    | 'beach'
    | 'family'
    | 'sunset'
  image: string | null
  icon: string
}

export const activityItems: ActivityItem[] = [
  { id: 'horseRiding', image: null, icon: 'horse' },
  { id: 'scubaDiving', image: null, icon: 'waves' },
  { id: 'swimming', image: null, icon: 'droplets' },
  { id: 'quads', image: null, icon: 'car' },
  { id: 'motorcycles', image: null, icon: 'bike' },
  { id: 'beach', image: null, icon: 'umbrella' },
  { id: 'family', image: null, icon: 'users' },
  { id: 'sunset', image: null, icon: 'sunset' },
]

export const resortInfo = {
  phone: '0558783729',
  phoneHref: '+213558783729',
  address: 'HR8X+P93, Bou Zadjar, Algeria',
  // Bou Zedjar coastal village, Aïn Témouchent Province
  lat: 35.5803,
  lng: -1.149,
  mapEmbedUrl:
    'https://www.google.com/maps?q=HR8X%2BP93+Bou+Zadjar+Algeria&output=embed',
  mapLinkUrl: 'https://www.google.com/maps/search/?api=1&query=HR8X%2BP93+Bou+Zadjar+Algeria',
}
