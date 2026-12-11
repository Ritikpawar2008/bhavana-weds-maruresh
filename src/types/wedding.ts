export type EventCardVariant = 'telvan' | 'haldi' | 'wedding';

export interface WeddingEventConfig {
  id: string;
  orderMarathi: string;
  cardVariant: EventCardVariant;
  title: string;
  dateMarathi: string;
  timeMarathi?: string;
  locationLines: string[];
}

export interface NimantrakContactConfig {
  id: string;
  nameMarathi: string;
  phone: string;
}

export interface LocationCardConfig {
  id: string;
  badge: string;
  title: string;
  addressLines: string[];
  associatedEvents: string[];
  mapShortUrl?: string;
  mapEmbedUrl?: string;
}

export interface GalleryPhotoConfig {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
  width?: number;
  height?: number;
  isPlaceholder?: boolean;
}

export interface WeddingConfig {
  openingDoor: {
    tapHint: string;
    doorAriaLabel: string;
  };
  couple: {
    brideFirstName: string;
    brideFullName: string;
    groomFirstName: string;
    groomFullName: string;
    blessingInvocation: string;
    invitationHeader: string;
    tagline: string;
    mandapHeroImage: string;
    mandapHeroAlt: string;
  };
  nimantrakSection: {
    heading: string;
    contacts: NimantrakContactConfig[];
    closingFamilyLine: string;
  };
  muhurta: {
    dateDayMonthMarathi: string;
    dateYearMarathi: string;
    dateMarathi: string;
    dayMarathi: string;
    timeMarathi: string;
    targetIso: string;
    expiredTitle: string;
    expiredMessage: string;
  };
  eventsSection: {
    heading: string;
    events: WeddingEventConfig[];
  };
  venueSection: {
    heading: string;
    subtitle: string;
    directionsLabel: string;
    mapTitle: string;
    residence: LocationCardConfig;
    weddingVenue: LocationCardConfig;
  };
  gallerySection: {
    heading: string;
    subtitle: string;
    photos: GalleryPhotoConfig[];
  };
  audio: {
    trackTitleMarathi: string;
    audioUrl: string;
  };
}
