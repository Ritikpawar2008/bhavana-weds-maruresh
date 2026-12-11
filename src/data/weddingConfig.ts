import eventReceptionImg from '../assets/event-reception.jpg';
import gallery1Img from '../assets/gallery-1.jpg';
import gallery2Img from '../assets/gallery-2.jpg';
import gallery4Img from '../assets/gallery-4.jpg';
import storyMeetingImg from '../assets/story-meeting.jpg';
import { WeddingConfig } from '../types/wedding';

/**
 * मध्यवर्ती संपादित करण्यायोग्य विवाह माहिती संच (भावना & मयुरेश)
 * -----------------------------------------------------------------
 * वधू: भावना | वर: मयुरेश
 * विवाह दिनांक: २७ डिसेंबर २०२६, रविवार, दुपारी १२:४५ वाजता (IST)
 * निवासस्थान: प्लॉट नं. ११A, ए विंग, तुलसी अपार्टमेंट, क्रोमा शोरूम समोर, गुलमोहर नगर, पाथर्डी फाटा, नाशिक – ४२२०१०
 * विवाहस्थळ: श्रीकृष्ण गार्डन आणि मंगल कार्यालय, विल्होळी गाव, मुंबई एक्सप्रेस हायवे जवळ, नाशिक – ४२२०१०
 */
export const weddingConfig: WeddingConfig = {
  openingDoor: {
    tapHint: 'स्पर्श करा',
    doorAriaLabel: 'वाड्याचे कोरीव लाकडी दार उघडण्यासाठी स्पर्श करा',
  },

  couple: {
    brideFirstName: 'भावना',
    brideFullName: 'चि. सौ. का. भावना',
    groomFirstName: 'मयुरेश',
    groomFullName: 'चि. मयुरेश',
    blessingInvocation: '॥ श्री गणेशाय नमः ॥',
    invitationHeader: 'सस्नेह निमंत्रण',
    tagline: 'दोन मनांचा, दोन कुटुंबांचा सुंदर मिलाप...',
    mandapHeroImage: '/images/wedding/layers/02_mandap_hero_mobile.png',
    mandapHeroAlt: 'दगडी खांब, हस्तिदंती पडदे, झेंडूच्या माळा व पितळी उरळीने सजलेला भव्य विवाह मंडप',
  },

  nimantrakSection: {
    heading: 'निमंत्रक',
    contacts: [
      {
        id: 'nimantrak-1',
        nameMarathi: 'श्री.पंढरीनाथ शंकर वाघ',
        phone: '8104598522',
      },
      {
        id: 'nimantrak-2',
        nameMarathi: 'सौ.सुमन पंढरीनाथ वाघ',
        phone: '8805675969',
      },
      {
        id: 'nimantrak-3',
        nameMarathi: 'ची.पवन पंढरीनाथ वाघ',
        phone: '8806305389',
      },
    ],
    closingFamilyLine: 'समस्त वाघ पा.परिवार व आप्तेष्ठ',
  },

  muhurta: {
    dateDayMonthMarathi: '२७ डिसेंबर',
    dateYearMarathi: '२०२६',
    dateMarathi: '२७ डिसेंबर २०२६',
    dayMarathi: 'रविवार',
    timeMarathi: 'दुपारी १२:४५ वाजता',
    targetIso: '2026-12-27T12:45:00+05:30',
    expiredTitle: 'शुभमंगल सोहळा संपन्न झाला',
    expiredMessage:
      'भावना आणि मयुरेश यांच्या नव्या सहजीवनासाठी आपले प्रेम व शुभाशीर्वाद सदैव सोबत राहोत.',
  },

  eventsSection: {
    heading: 'मंगलकार्य',
    events: [
      {
        id: 'telvan',
        orderMarathi: '०१',
        cardVariant: 'telvan',
        title: 'तेलवण',
        dateMarathi: 'शुक्रवार, २५ डिसेंबर २०२६',
        locationLines: ['निवासस्थान'],
      },
      {
        id: 'mandav-halad',
        orderMarathi: '०२',
        cardVariant: 'haldi',
        title: 'मांडव आणि हळद',
        dateMarathi: 'शनिवार, २६ डिसेंबर २०२६',
        locationLines: [
          'मांडव – निवासस्थान.',
          'हळद – निवासस्थान.',
          'दुपारी ४ नंतर हळदीचा कार्यक्रम विवाहस्थळी.',
        ],
      },
      {
        id: 'vivah',
        orderMarathi: '०३',
        cardVariant: 'wedding',
        title: 'विवाह',
        dateMarathi: 'रविवार, २७ डिसेंबर २०२६',
        timeMarathi: 'दुपारी १२:४५ वाजता',
        locationLines: ['विवाहस्थळ.'],
      },
    ],
  },

  venueSection: {
    heading: 'कार्यक्रम स्थळे',
    subtitle: 'सोहळ्यानुसार अचूक पत्ता व नकाशा',
    directionsLabel: 'दिशा पहा',
    mapTitle: 'श्रीकृष्ण गार्डन आणि मंगल कार्यालय नकाशा',
    residence: {
      id: 'nivassthan',
      badge: 'निवासस्थान',
      title: 'निवासस्थान',
      addressLines: [
        'प्लॉट नं. ११A, ए विंग,',
        'तुलसी अपार्टमेंट,',
        'क्रोमा शोरूम समोर,',
        'गुलमोहर नगर, पाथर्डी फाटा,',
        'नाशिक – ४२२०१०.',
      ],
      associatedEvents: ['तेलवण', 'मांडव', 'हळदीचा कार्यक्रम (दुपारी ४ वाजेपूर्वी)'],
    },
    weddingVenue: {
      id: 'vivahsthal',
      badge: 'विवाहस्थळ',
      title: 'श्रीकृष्ण गार्डन आणि मंगल कार्यालय',
      addressLines: [
        'विल्होळी गाव,',
        'मुंबई एक्सप्रेस हायवे जवळ,',
        'नाशिक – ४२२०१०.',
      ],
      associatedEvents: ['हळदीचा कार्यक्रम (दुपारी ४ नंतर)', 'शुभविवाह'],
      mapShortUrl: 'https://maps.app.goo.gl/gK3SdUmn58tYBLYQ8?g_st=aw',
      mapEmbedUrl:
        'https://maps.google.com/maps?q=Shree+Krishna+Garden+%26+Lawns,+Gaikwad+Mala+Road,+Vilholi,+Nashik,+Maharashtra+422010&t=m&z=15&ie=UTF8&iwloc=&output=embed',
    },
  },

  gallerySection: {
    heading: 'गॅलरी',
    subtitle: 'मंगलमय स्नेहाच्या पाच अनमोल झलका',
    photos: [
      {
        id: 'g1',
        src: gallery1Img,
        alt: 'तात्पुरते नमुना छायाचित्र ०१',
        caption: 'नमुना छायाचित्र ०१',
        tag: 'क्षण ०१',
        isPlaceholder: true,
      },
      {
        id: 'g2',
        src: gallery2Img,
        alt: 'तात्पुरते नमुना छायाचित्र ०२',
        caption: 'नमुना छायाचित्र ०२',
        tag: 'क्षण ०२',
        isPlaceholder: true,
      },
      {
        id: 'g3',
        src: gallery4Img,
        alt: 'तात्पुरते नमुना छायाचित्र ०३',
        caption: 'नमुना छायाचित्र ०३',
        tag: 'क्षण ०३',
        isPlaceholder: true,
      },
      {
        id: 'g4',
        src: storyMeetingImg,
        alt: 'तात्पुरते नमुना छायाचित्र ०४',
        caption: 'नमुना छायाचित्र ०४',
        tag: 'क्षण ०४',
        isPlaceholder: true,
      },
      {
        id: 'g5',
        src: eventReceptionImg,
        alt: 'तात्पुरते नमुना छायाचित्र ०५',
        caption: 'नमुना छायाचित्र ०५',
        tag: 'क्षण ०५',
        isPlaceholder: true,
      },
    ],
  },

  /**
   * वापरकर्त्याने दिलेली मूळ पार्श्वसंगीत फाइल (public/audio/bhavana_wedding_music.m4a).
   * पर्यायी गाणे किंवा बाह्य संगीत वापरलेले नाही.
   */
  audio: {
    trackTitleMarathi: 'भावना आणि मयुरेश विवाह पार्श्वसंगीत',
    audioUrl: '/audio/bhavana_wedding_music.m4a',
  },
};
