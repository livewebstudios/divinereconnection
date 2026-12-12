// The five services, in the order the handoff sets. One source for the nav
// dropdown, the footer, the services overview and the service pages.
// Copy marked DRAFT in the handoff still needs Stella's review.

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  nav: string; // all-caps nav label is applied in CSS
  name: string; // schema + cards
  door: 'faith' | 'healing' | 'seeker';
  title: string; // <title>
  description: string; // meta description
  h1: string;
  intro: string;
  where?: string; // hero fact card "Where" row; falls back to the shared line
  forWhoLead?: string; // "Is this for you?" lead; falls back to the shared line
  card: string; // one short paragraph for overview cards
  price: string; // shown on cards, chips and fact cards
  priceNote?: string;
  offerPrice?: string; // numeric price for JSON-LD offers; omitted when there is no fixed figure
  forWho: string[];
  expect: { heading: string; body: string }[];
  faqs: Faq[];
  formService: string; // preselected value in the request form
  photo?: string; // base name in public/images/photos/ (480 and 800 wide, 4:5)
  photoAlt?: string;
  photoHue?: 'strong'; // a deeper violet cast (Stella asked for a purple hue)
  glow?: string; // decorative glow panel in place of the photo (path under public/)
  photoSize?: 'small'; // a smaller print, about 240px wide (round 9: Healing Hands)
};

export const SUPPORT_LINE =
  'Sessions are spiritual support. They work alongside the care you get from your doctor or therapist and never replace it.';

// Stella's own disclaimer (2026-11-23). Shown after a bold "Please note." wherever
// a note sits beside healing results: Testimonials, "After a healing." on
// Pranic Healing, and under her healing sentence on About. SUPPORT_LINE stays
// for the FAQ answers and the Spiritual Communication disclaimer.
export const HEALING_NOTE =
  'Pranic Healing is not intended to replace orthodox medicine but rather to complement it. Sessions support wellness and do not replace medical or mental health care.';

// Stella's own wording (2026-11-17). Used on Home and About.
export const FAITH_LINE = 'Stella’s devotion and trust in her own divine connection is at the center of what she does.';

export const services: Service[] = [
  {
    slug: 'prayer',
    nav: 'Prayer',
    name: 'Prayer',
    door: 'faith',
    title: 'Prayer Requests: Divine ReConnection',
    description:
      'Send a prayer request for yourself or someone you love. Stella Crispo prays personally with people of every background. Free.',
    h1: 'Someone to pray with you.',
    intro:
      'When life is heavy, it helps to know someone is praying with you by name. Send a request for yourself or for someone you love, and Stella prays for them personally.',
    card: 'Someone to pray with you, or for someone you love. Send a request and Stella prays personally.',
    price: 'Free',
    offerPrice: '0',
    forWho: [
      'You are grieving, worried or worn down and would like someone to pray with you',
      'Someone you love is going through a hard season and you want them held in prayer',
      'You would rather pray together out loud, by phone, than send a note',
    ],
    expect: [
      {
        heading: 'Send a request',
        body: 'Use the form on this page. Tell Stella who the prayer is for and what is on your heart. Share as much or as little as you like.',
      },
      {
        heading: 'Stella prays personally',
        body: 'Every request is read by Stella and no one else. She prays for the person by name and keeps what you share private.',
      },
      {
        heading: 'Or pray together',
        body: 'If you would like to pray together, leave a phone number and Stella will call to set a time.',
      },
    ],
    faqs: [
      {
        q: 'How do I send a prayer request? Can I ask for someone else?',
        a: 'Use the prayer request form on this page. Yes, you can ask for someone you love. Their first name is all I need.',
      },
      {
        q: 'Do I need to share your beliefs to work with you?',
        a: 'No. People of every background work with me. My devotion and trust in my own divine connection is at the center of what I do.',
      },
    ],
    formService: 'Prayer',
    photo: 'stella-prayer',
    photoAlt: 'Stella Crispo looking up at the sky in afternoon light.',
  },
  {
    slug: 'pranic-healing',
    nav: 'Pranic Healing',
    name: 'Pranic Healing',
    door: 'healing',
    title: 'Pranic Healing in Montclair NJ and Remote Sessions',
    description:
      'No-touch Pranic Healing with certified healer Stella Crispo. Remote sessions, or in person in Montclair, NJ on request. $65, sliding scale.',
    h1: 'Pranic Healing with Stella Crispo.',
    intro:
      'Pranic Healing is a no-touch energy healing modality. Stella works with your energy and the divine to clear what feels heavy and strengthen what feels depleted. Healings are all remote unless in-person is requested.',
    where: 'Free consultations in Montclair, NJ, via phone or remote.',
    forWhoLead: 'People usually turn to Pranic Healing when:',
    card: 'A no-touch energy healing modality. Healings are remote unless in-person is requested, and you do not need to be present in real time.',
    price: '$65',
    priceNote: 'per session, sliding scale available',
    offerPrice: '65',
    forWho: [
      'You feel drained, stuck or carrying something heavy and need cleansing and support',
      'You would like healing for someone you love, near or far',
      'You are looking for something to support the healing of your body in tandem with any conventional physical or psychological care you are receiving',
    ],
    expect: [
      {
        heading: 'What it is',
        body: 'Pranic Healing was founded by Master Choa Kok Sui and is based on the body’s ability to heal itself. It is non-denominational and works with energy or “prana.” It is gentle and powerful, and people come to it for everything from headaches and minor injuries to long-term illness. It is also highly successful for those suffering from emotional weight such as anxiety, depression and addiction. All is alongside the care they get from their doctors. Contact Stella for more information and a free consultation.',
      },
      {
        heading: 'Powerful remote healing',
        body: 'Healing is highly effective remotely and you need not be available at the time that healing is shared. Consultations are free.',
      },
      {
        heading: 'Healing for someone else',
        body: 'You can request a session for someone you love. Tell Stella who it is for and she will follow up with you about the details.',
      },
      {
        heading: 'Stella’s training',
        body: 'Stella began studying Pranic Healing at The Center for Pranic Healing, Lyndhurst, NJ in 2017. She is a Certified Pranic Healer which includes Advanced Pranic Healing, Pranic Psychotherapy, Pranic Crystal Healing and Pranic Psychic Self-Defense. Her healings include several “miracle” cases. Among them was a young woman who shared her story on the Dr. Oz Show after coming off a ventilator following two healings. Another testimony came from a man who recovered after being intubated and told his story on NJ News.',
      },
    ],
    faqs: [
      {
        q: 'What is Pranic Healing?',
        a: 'A no-touch energy healing practice founded by Master Choa Kok Sui. I work with your energy to clear what feels heavy and strengthen what feels depleted.',
      },
      {
        q: 'How does a remote session work?',
        a: 'You can send a request here and I will follow up to discuss your condition and needs. You do not have to be present in real time for healings. I will check in with you regularly, and I encourage you to contact me with updates or questions.',
      },
      {
        q: 'Is this a substitute for medical or mental health care?',
        a: 'No. Healings work alongside the care you get from your doctor or therapist and are valuable in strengthening and supporting your body and mind.',
      },
    ],
    formService: 'Pranic Healing',
    // Round 6c (12-03): an original Healing Hands image (made to replace
    // Stella's watermarked stock file) replaces the purple energy glow.
    // Round 9 (Stella, 12-10): "Please shrink 'hands' pic": about 25% smaller.
    photo: 'healing-hands',
    photoAlt: 'Two open hands holding soft light and sparkles.',
    photoSize: 'small',
  },
  {
    slug: 'spiritual-guidance',
    nav: 'Intuitive Guidance',
    name: 'Intuitive and Psychic Guidance',
    door: 'seeker',
    title: 'Intuitive and Psychic Guidance with Stella Crispo',
    description:
      'Honest guidance for a decision or a relationship with Stella Crispo. $85 a session, in person, by phone or online.',
    h1: 'Guidance for where you are right now.',
    intro:
      'A conversation not a performance. Bring the decision you keep circling, the conflict you cannot settle or the question you have not answered yet, and talk it through with Stella.',
    // Round 9 (Stella, 12-10): "Where we meet" moves to the right, in the fact card.
    where: 'In person in Montclair, NJ, by phone or online. Choose whichever helps you speak freely.',
    card: 'Honest, caring guidance when you are at a crossroads, facing a decision or just need to talk it through.',
    price: '$85',
    priceNote: 'per session',
    offerPrice: '85',
    forWho: [
      'You are at a crossroads in work, family or a relationship',
      'You keep circling the same decision and want a clear, caring outside view',
      'You would simply like a spiritual chat with someone who listens',
    ],
    expect: [
      {
        heading: 'A real conversation',
        body: 'Stella shares what she senses and you can ask questions along the way. Life path, decisions, conflict, or just talking things through.',
      },
    ],
    faqs: [
      {
        q: 'What happens during a session?',
        a: 'It is a conversation. I share what comes through and you can ask questions along the way. We can meet in person, by phone or online.',
      },
      {
        q: 'What does it cost?',
        a: 'Intuitive and Psychic Guidance is $85 per session.',
      },
    ],
    formService: 'Intuitive and Psychic Guidance',
    // Round 6b: full-size reaching-tree original, with a purple hue (Stella, 12-03).
    photo: 'reaching-tree',
    photoAlt: 'A woman reaching up toward sunlit branches.',
    photoHue: 'strong',
  },
  {
    slug: 'readings',
    nav: 'Readings',
    name: 'Readings',
    door: 'seeker',
    title: 'Readings with Stella Crispo, Montclair NJ',
    description:
      'Private readings and readings for groups and events with Stella Crispo. $85 a session, in person in Montclair, NJ, or remotely.',
    h1: 'Readings with Stella.',
    intro:
      'Stella’s readings combine intuition, energy, messages from loved ones and plain conversation. She reads privately, and for groups and gatherings.',
    card: 'Private readings and readings for groups, combining intuition, energy and plain conversation.',
    price: '$85',
    priceNote: 'per session',
    offerPrice: '85',
    forWho: [
      'You want a private reading for a question that matters to you',
      'You would like to have a reading with someone who is honest',
      'You are planning a party or gathering and want readings for your guests',
    ],
    expect: [
      {
        heading: 'What a reading is',
        body: 'A reading is a conversation. Stella shares what comes through and you can ask questions as you go. Some readings include messages from loved ones who have passed.',
      },
      {
        heading: 'Spiritual Readings',
        body: 'A reading that changed Stella’s own life led her to continue her spiritual studies which in turn strengthened her own connection to the divine. She guides you through any conflicts you are experiencing: physical, emotional and spiritual.',
      },
      {
        heading: 'Readings for groups and parties',
        body: 'Stella reads at private and public events. Send the date and details through the event form and she will reply with what fits your gathering.',
      },
      {
        heading: 'An honest promise',
        body: '“I can’t promise what will come through. I’ll be honest with you, and I’ll never tell you something just because you want to hear it.”',
      },
    ],
    faqs: [
      {
        q: 'What happens during a reading?',
        a: 'A reading is a conversation. I share what comes through and you can ask questions along the way. We can meet in person, by phone or online.',
      },
      {
        q: 'Do you do readings at parties and events?',
        a: 'Yes. Send the date and details through the event form on the Events page.',
      },
    ],
    formService: 'Readings',
    // Round 9 (Stella, 12-10): no photo on Readings.
  },
  {
    slug: 'spiritual-communication',
    nav: 'Spiritual Communication',
    name: 'Spiritual Communication',
    door: 'seeker',
    title: 'Spiritual Communication and Grief: Stella Crispo',
    description:
      'Gentle, honest sessions for people missing someone who has passed. $85 a session, in person, by phone or online.',
    h1: 'When you wish you could talk to them one more time.',
    intro:
      'Grief leaves so much unsaid. In a spiritual communication session, Stella listens for messages from loved ones who have passed and shares what comes through, gently and honestly. Communication with living or passed-on loved ones is available if you wish.',
    card: 'Gentle, honest sessions for people missing someone who has passed.',
    price: '$85',
    priceNote: 'per session',
    offerPrice: '85',
    forWho: [
      'You are missing someone and long for a sense of connection',
      'There is something you wish you had said, or heard',
      'You want a calm, caring space to talk about the person you lost',
    ],
    expect: [
      {
        heading: 'What a session is like',
        body: 'Quiet and unhurried. Stella shares what she receives and you are free to ask questions, pause or simply listen.',
      },
      {
        heading: 'What she can and cannot promise',
        body: 'Stella cannot promise who or what will come through. She will be honest with you about what she receives and never tell you something just because you want to hear it.',
      },
      {
        heading: 'Where we meet',
        body: 'In person in Montclair, NJ USA, by phone or online.',
      },
    ],
    faqs: [
      {
        q: 'Can you connect with someone I’ve lost?',
        a: 'Many of my sessions include messages from loved ones who have passed. I can’t promise what will come through. I’ll be honest with you, and I’ll never tell you something just because you want to hear it.',
      },
      {
        q: 'Is this a substitute for grief counseling?',
        a: `No. ${SUPPORT_LINE}`,
      },
    ],
    formService: 'Spiritual Communication',
    // Round 9 (Stella, 12-10): the rose moved to Testimonials. No photo here.
  },
];

export const serviceOptions = [...services.map((s) => s.formService), 'Not sure yet'];
