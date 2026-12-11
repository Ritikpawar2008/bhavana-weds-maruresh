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
    subtitle: 'भावना आणि मयुरेश यांच्या स्नेहमय आठवणी',
    photos: [
      {
        id: 'g1',
        src: '/images/gallery/photo-1.jpg',
        alt: 'भावना आणि मयुरेश आनंदाने हात उंचावून नृत्य करतानाचे छायाचित्र',
        caption: 'आनंदोत्सव आणि नव्या प्रवासाचा सोहळा',
        tag: 'क्षण ०१',
        width: 682,
        height: 1024,
      },
      {
        id: 'g2',
        src: '/images/gallery/photo-2.jpg',
        alt: 'राजेशाही आसनावर बसून स्मितहास्य करणारे भावना आणि मयुरेश',
        caption: 'सस्नेह दृष्टी आणि गोड स्मित',
        tag: 'क्षण ०२',
        width: 682,
        height: 1024,
      },
      {
        id: 'g3',
        src: '/images/gallery/photo-3.jpg',
        alt: 'साखरपुड्याच्या व्यासपीठावर मयुरेश भावनाला अंगठी घालतानाचे छायाचित्र',
        caption: 'साखरपुड्याचा अविस्मरणीय क्षण',
        tag: 'क्षण ०३',
        width: 1024,
        height: 682,
      },
      {
        id: 'g4',
        src: '/images/gallery/photo-4.jpg',
        alt: 'फुलांच्या सजावटीखाली हात हातात घेऊन उभे असलेले भावना आणि मयुरेश',
        caption: 'साथ जन्मभराची, विश्वास आयुष्यभराचा',
        tag: 'क्षण ०४',
        width: 682,
        height: 1024,
      },
      {
        id: 'g5',
        src: '/images/gallery/photo-5.jpg',
        alt: 'हिरवळीच्या पार्श्वभूमीवर एकमेकांकडे पाहून हसणारे भावना आणि मयुरेश',
        caption: 'प्रसन्न निसर्ग आणि दोन मनांचा मिलाप',
        tag: 'क्षण ०५',
        width: 682,
        height: 1024,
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
