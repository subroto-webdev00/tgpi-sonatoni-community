import type { Localized } from "@/config/site";

const l = (bn: string, en: string): Localized => ({ bn, en });

/**
 * Homepage copy (Bengali + English).
 * NOTE: all text here is draft copy — edit freely. Donation figures and the
 * Puja date are intentionally NOT filled in; they are marked as placeholders.
 */
export const home = {
  notices: [
    l("সরস্বতী পূজা অনুষ্ঠিত হবে বৃহস্পতিবার, ১১ ফেব্রুয়ারি ২০২৭", "Saraswati Puja will be held on Thursday, February 11, 2027"),
    l("কমিউনিটির নতুন সদস্য নিবন্ধন চলছে — যোগ দিন", "New member registration is open — join us"),
    l("অনুদানের হিসাব নিবন্ধিত সদস্যদের জন্য খোলা", "Donation records are open for registered members"),
    l("যেকোনো তথ্যের জন্য কমিটির সদস্যদের সাথে যোগাযোগ করুন", "Contact the committee members for any information"),
  ],

  hero: {
    title: l("টিজিপিআই সনাতনী কমিউনিটিতে স্বাগতম", "Welcome to TGPI Sanatani Community"),
    tagline: l(
      "ঐক্য, শ্রদ্ধা ও সেবার বন্ধনে সনাতনী শিক্ষার্থীদের একসাথে পথচলা",
      "Walking together in unity, respect and service",
    ),
    explore: l("কমিউনিটি ঘুরে দেখুন", "Explore Community"),
  },

  about: {
    eyebrow: l("আমাদের সম্পর্কে", "About Us"),
    title: l("আমাদের কমিউনিটি", "Our Community"),
    intro: l(
      "টিজিপিআই সনাতনী কমিউনিটি ঠাকুরগাঁও সরকারি পলিটেকনিক ইনস্টিটিউটের সনাতনী শিক্ষার্থীদের পারস্পরিক সহযোগিতার একটি প্ল্যাটফর্ম। এখানে আমরা ধর্মীয় ও সাংস্কৃতিক ঐতিহ্য চর্চা করি, একে অপরের পাশে দাঁড়াই এবং ক্যাম্পাস জীবনকে আরও অর্থবহ করে তুলি।",
      "TGPI Sanatani Community is a platform of mutual support for the Sanatani students of Thakurgaon Government Polytechnic Institute. Here we practise our religious and cultural heritage, stand by one another and make campus life more meaningful.",
    ),
    mission: {
      title: l("আমাদের লক্ষ্য", "Our Mission"),
      text: l(
        "ইনস্টিটিউটের সনাতনী শিক্ষার্থীদের মধ্যে ঐক্য গড়ে তোলা, ধর্মীয় ও সাংস্কৃতিক অনুষ্ঠান আয়োজন করা এবং প্রয়োজনের সময় শিক্ষা ও সামাজিক সহায়তা নিশ্চিত করা।",
        "To build unity among the Sanatani students of the institute, organise religious and cultural events, and make sure educational and social support is there when it is needed.",
      ),
    },
    vision: {
      title: l("আমাদের স্বপ্ন", "Our Vision"),
      text: l(
        "একটি সুশৃঙ্খল, সহমর্মী ও সাংস্কৃতিকভাবে সমৃদ্ধ কমিউনিটি, যেখানে প্রতিটি শিক্ষার্থী নিজেকে নিরাপদ ও মূল্যবান মনে করে।",
        "A disciplined, compassionate and culturally rich community where every student feels safe and valued.",
      ),
    },
    values: {
      title: l("আমাদের মূল্যবোধ", "Our Values"),
      items: [
        l("ঐক্য", "Unity"),
        l("শ্রদ্ধা", "Respect"),
        l("সেবা", "Service"),
        l("শিক্ষা", "Learning"),
        l("স্বচ্ছতা", "Transparency"),
      ],
    },
    activities: {
      title: l("আমাদের কার্যক্রম", "Our Activities"),
      items: [
        l("ধর্মীয় অনুষ্ঠান ও পূজা", "Religious events and pujas"),
        l("সাংস্কৃতিক কর্মসূচি", "Cultural programs"),
        l("শিক্ষা ও ক্যারিয়ার পরামর্শ", "Study and career guidance"),
        l("সামাজিক সেবামূলক কাজ", "Social service work"),
      ],
    },
  },

  puja: {
    eyebrow: l("সরস্বতী পূজা", "Saraswati Puja"),
    title: l("সরস্বতী পূজা ২০২৭", "Saraswati Puja 2027"),
    titleFirst: l("সরস্বতী", "Saraswati"),
    titleHighlight: l("পূজা ২০২৭", "Puja 2027"),
    intro: l(
      "বিদ্যা ও জ্ঞানের দেবী মা সরস্বতীর আরাধনা আমাদের কমিউনিটির সবচেয়ে বড় আয়োজন। ইনস্টিটিউট ক্যাম্পাসে সবাই মিলে ভক্তি ও আনন্দের সঙ্গে এই পূজা উদযাপন করাই আমাদের লক্ষ্য।",
      "Worship of Goddess Saraswati, the deity of knowledge and learning, is our community's biggest occasion. Our aim is to celebrate the puja together on campus with devotion and joy.",
    ),
    infoTitle: l("পূজার তথ্য", "Puja Information"),
    dateLabel: l("তারিখ", "Date"),
    dateValue: l(
      "আগামী শ্রীশ্রী সরস্বতী পূজা — বৃহস্পতিবার, ১১ ফেব্রুয়ারি ২০২৭",
      "Upcoming Sri Sri Saraswati Puja — Thursday, February 11, 2027",
    ),
    locationLabel: l("স্থান", "Location"),
    activitiesTitle: l("পূজার আয়োজন", "Puja Activities"),
    activities: [
      l("দেবী সরস্বতীর পূজা ও পুষ্পাঞ্জলি", "Puja and pushpanjali for Goddess Saraswati"),
      l("প্রসাদ বিতরণ", "Prasad distribution"),
      l("সাংস্কৃতিক অনুষ্ঠান", "Cultural program"),
      l("সাজসজ্জা ও প্রস্তুতিতে সবার অংশগ্রহণ", "Everyone joins in decoration and preparation"),
    ],
    galleryTitle: l("গ্যালারি প্রিভিউ", "Gallery Preview"),
    galleryEmpty: l("এই বছরের ছবি শীঘ্রই যুক্ত হবে", "Photos for this year will be added soon"),
    videoTitle: l("পূজার ভিডিও", "Puja Video"),
    videoSrc: "https://www.youtube.com/embed/56r1G9v4AdA",
    archiveTitle: l("পূর্ববর্তী বছরের গ্যালারি", "Previous Years' Gallery"),
    archiveEmpty: l(
      "পূর্ববর্তী বছরের পূজার ছবি পাওয়া গেলে এখানে যুক্ত করা হবে।",
      "Photos from previous years' pujas will be added here once available.",
    ),
    tiles: [
      {
        year: 2026,
        src: "/images/puja/puja-pandal.webp",
        caption: l("পূজার আয়োজন", "Puja arrangement"),
      },
      {
        year: 2026,
        src: "/images/puja/members-gathering.webp",
        caption: l("সদস্যদের মিলন", "Members gathering"),
      },
      {
        year: 2026,
        src: "/images/puja/puja-ritual.webp",
        caption: l("পূজার মুহূর্ত", "Puja moments"),
      },
      {
        year: 2026,
        src: "/images/puja/saraswati-idol.webp",
        caption: l("মা সরস্বতীর প্রতিমা", "Goddess Saraswati idol"),
      },
      {
        year: 2026,
        src: "/images/puja/radha-krishna.webp",
        caption: l("রাধা-কৃষ্ণ", "Radha Krishna"),
      },
      {
        year: 2026,
        src: "/images/puja/durga-idol.webp",
        caption: l("দেবী দুর্গা", "Goddess Durga"),
      },
      {
        year: 2026,
        src: "/images/puja/puja-pandal-2.webp",
        caption: l("পূজার প্রস্তুতি", "Puja preparation"),
      },
      {
        year: 2026,
        src: "/images/puja/puja-selfie.webp",
        caption: l("সদস্যদের আড্ডা", "Members get-together"),
      },
      {
        year: 2026,
        src: "/images/puja/puja-ritual-2.webp",
        caption: l("পূজার আনুষ্ঠানিকতা", "Puja ritual"),
      },
      {
        year: 2026,
        src: "/images/puja/puja-prayer.webp",
        caption: l("সম্মিলিত প্রার্থনা", "Collective prayer"),
      },
      {
        year: 2026,
        src: "/images/puja/puja-prayer-2.webp",
        caption: l("উপাসনার সময়", "Prayer time"),
      },
    ],
  },

  support: {
    eyebrow: l("শিক্ষার্থী সহায়তা", "Student Support"),
    title: l("আমরা আপনার পাশে আছি", "We Are Here for You"),
    titleFirst: l("আমরা আপনার পাশে", "We Are Here"),
    titleHighlight: l("আছি", "for You"),
    description: l(
      "পড়াশোনা থেকে জরুরি প্রয়োজন — প্রতিটি ধাপে কমিউনিটি আপনার পাশে।",
      "From studies to urgent needs — the community stands by you at every step.",
    ),
    detailsLabel: l("বিস্তারিত দেখুন", "View details"),
    contactUs: l("যোগাযোগ করুন", "Contact Us"),
    cards: [
      {
        key: "academic",
        title: l("শিক্ষা সহায়তা", "Academic Support"),
        text: l(
          "পড়াশোনায় সমস্যা হলে সহপাঠী ও অভিজ্ঞদের কাছ থেকে সহায়তা নিন।",
          "Get help from classmates and experienced students when you struggle with your studies.",
        ),
        channel: "facebookGroup",
      },
      {
        key: "seniors",
        title: l("সিনিয়রদের পরামর্শ", "Senior Guidance"),
        text: l(
          "সিনিয়রদের অভিজ্ঞতা থেকে ক্লাস, ল্যাব, ক্যারিয়ার ও চাকরির দিকনির্দেশনা পান।",
          "Learn from seniors' experience about classes, labs, careers and jobs.",
        ),
        channel: "messengerGroup",
      },
      {
        key: "resources",
        title: l("শিক্ষামূলক রিসোর্স", "Educational Resources"),
        text: l(
          "নোট, বই ও প্রয়োজনীয় শেখার উপকরণের তথ্য একসাথে পান।",
          "Find notes, books and useful learning materials in one place.",
        ),
        channel: "facebookGroup",
      },
      {
        key: "emergency",
        title: l("জরুরি সহযোগিতা", "Emergency Support"),
        text: l(
          "বিপদ বা জরুরি প্রয়োজনে কমিউনিটির সদস্যদের সঙ্গে দ্রুত যোগাযোগ করুন।",
          "Reach community members quickly when you face trouble or an urgent need.",
        ),
        channel: "messengerGroup",
      },
    ],
  },

  developer: {
    eyebrow: l("নির্মাতা ও ডেভেলপার", "Creator & Developer"),
    titleFirst: l("নির্মাতা ও", "Creator &"),
    titleHighlight: l("ডেভেলপার", "Developer"),
    messageTitle: l("কিছু কথা", "A Few Words"),
    message: l(
      "ঠাকুরগাঁও পলিটেকনিক ইনস্টিটিউটে অধ্যয়নরত সকল সনাতনী শিক্ষার্থীদের জন্য আমাদের এই ক্ষুদ্র প্রচেষ্টা।",
      "This is our small effort for all Sanatani students studying at Thakurgaon Polytechnic Institute.",
    ),
    messageSecond: l(
      "আমাদের উদ্দেশ্য হলো শিক্ষার্থীদের মধ্যে ঐক্য ও ভ্রাতৃত্ববোধ গড়ে তোলা, সুন্দর ও সুশৃঙ্খলভাবে পূজা পরিচালনা করা, বিপদে-আপদে একে অপরের পাশে দাঁড়ানো এবং সুস্থ, সহমর্মী ও সাংস্কৃতিকভাবে সমৃদ্ধ একটি কমিউনিটি গড়ে তোলা।",
      "Our aim is to build unity and brotherhood among students, run the puja in a beautiful and orderly way, stand by one another in danger and need, and build a healthy, compassionate and culturally rich community.",
    ),
    messageThird: l(
      "আমাদের ছোট ভাই ও বোনদের প্রতি আমাদের একটি আহ্বান—আমরা যা গড়ে তুলেছি, তোমরা তার সুষ্ঠু সংরক্ষণ করো এবং এই ঐতিহ্যকে আরও সুন্দর করে আগামী দিনে এগিয়ে নিয়ে যাও।",
      "And to our younger brothers and sisters we say: protect and preserve what we have built, and carry this tradition forward to a brighter tomorrow.",
    ),
    messageClosing: l(
      "ঐক্য, ভ্রাতৃত্ব ও সহযোগিতায় এগিয়ে যাক আমাদের কমিউনিটি।",
      "May our community move forward in unity, brotherhood and cooperation.",
    ),
    image: "/images/puja-organizers/subroto-roy.webp",
    name: l("সুব্রত রায়", "Subroto Roy"),
    role: l("নির্মাতা ও ডেভেলপার", "Creator & Developer"),
    department: "Computer Science Technology",
    session: "23-24",
    phone: "01762411698",
    website: "https://subroto-roy.vercel.app/",
    learnMore: l("প্রোফাইল দেখুন", "View profile"),
  },

  gallery: {
    eyebrow: l("কার্যক্রম ও গ্যালারি", "Activities & Gallery"),
    title: l("আমাদের কর্মকাণ্ডের ঝলক", "A Glimpse of What We Do"),
    description: l(
      "কমিউনিটির অনুষ্ঠান, সাংস্কৃতিক আয়োজন ও সামাজিক কাজের ছবি ও ভিডিও।",
      "Photos and videos from our events, cultural programs and social work.",
    ),
    placeholder: l("ছবি শীঘ্রই যুক্ত হবে", "Photo coming soon"),
    videoPlaceholder: l("ভিডিও শীঘ্রই যুক্ত হবে", "Video coming soon"),
    viewMore: l("আরও দেখুন", "View More"),
    categories: [
      {
        key: "community",
        title: l("কমিউনিটি কার্যক্রম", "Community Activities"),
        text: l("সদস্যদের মিলনমেলা ও নিয়মিত আয়োজন", "Member gatherings and regular events"),
      },
      {
        key: "cultural",
        title: l("সাংস্কৃতিক অনুষ্ঠান", "Cultural Programs"),
        text: l("গান, আবৃত্তি ও সাংস্কৃতিক পরিবেশনা", "Music, recitation and performances"),
      },
      {
        key: "puja",
        title: l("সরস্বতী পূজার ছবি", "Saraswati Puja Photos"),
        text: l("পূজার আয়োজন ও আনন্দঘন মুহূর্ত", "Puja arrangements and joyful moments"),
      },
      {
        key: "social",
        title: l("সামাজিক কার্যক্রম", "Social Activities"),
        text: l("মানুষের পাশে দাঁড়ানোর উদ্যোগ", "Initiatives to stand by people"),
      },
    ],
    items: [
      { kind: "image", tone: 0, alt: l("সরস্বতী পূজা", "Saraswati Puja"), caption: l("সরস্বতী পূজা", "Saraswati Puja") },
      { kind: "video", tone: 1, alt: l("সাংস্কৃতিক অনুষ্ঠান", "Cultural program"), caption: l("সাংস্কৃতিক অনুষ্ঠান", "Cultural program") },
      { kind: "image", tone: 2, alt: l("কমিউনিটি মিলনমেলা", "Community gathering"), caption: l("কমিউনিটি মিলনমেলা", "Community gathering") },
      { kind: "image", tone: 3, alt: l("সামাজিক কার্যক্রম", "Social activity"), caption: l("সামাজিক কার্যক্রম", "Social activity") },
      { kind: "video", tone: 0, alt: l("পূজার ঝলক", "Puja highlights"), caption: l("পূজার ঝলক", "Puja highlights") },
      { kind: "image", tone: 1, alt: l("ক্যাম্পাসে আড্ডা", "Campus get-together"), caption: l("ক্যাম্পাসে আড্ডা", "Campus get-together") },
    ],
  },

  committee: {
    eyebrow: l("আমাদের কমিটি", "Our Committee"),
    title: l("কমিটির সদস্যবৃন্দ", "Committee Members"),
    titleFirst: l("কমিটির", "Committee"),
    titleHighlight: l("সদস্যবৃন্দ", "Members"),
    description: l(
      "টিজিপিআই সনাতনী কমিউনিটির সার্বিক কার্যক্রম পরিচালনার জন্য নির্বাচিত কমিটি।",
      "The committee chosen to run the overall activities of TGPI Sanatani Community.",
    ),
    intro: l(
      "টিজিপিআই সনাতনী কমিউনিটি কমিটি হলো ইনস্টিটিউটের সনাতনী শিক্ষার্থীদের প্রতিনিধিত্বকারী একটি নির্বাচিত দল। কমিটি কমিউনিটির সিদ্ধান্ত গ্রহণ, আয়-ব্যয়ের স্বচ্ছ হিসাব এবং সকল অনুষ্ঠান সুশৃঙ্খলভাবে আয়োজনের দায়িত্ব পালন করে।",
      "The TGPI Sanatani Community committee is an elected team that represents the Sanatani students of the institute. It takes community decisions, keeps transparent records of income and spending, and organises every event in an orderly way.",
    ),
    dutiesTitle: l("কমিটির দায়িত্ব", "Responsibilities"),
    duties: [
      l("কমিউনিটির সকল কার্যক্রম ও সিদ্ধান্ত পরিচালনা করা", "Run all community activities and decisions"),
      l("সরস্বতী পূজা ও সাংস্কৃতিক অনুষ্ঠান আয়োজন করা", "Organise Saraswati Puja and cultural events"),
      l("অনুদান ও খরচের স্বচ্ছ হিসাব রাখা", "Keep transparent records of donations and spending"),
      l("শিক্ষার্থীদের সমস্যায় পাশে দাঁড়ানো ও তথ্য পৌঁছে দেওয়া", "Support students in need and share information"),
    ],
    departmentLabel: l("বিভাগ", "Department"),
    semesterLabel: l("সেমিস্টার", "Semester"),
    contactLabel: l("যোগাযোগ", "Contact"),
    pendingValue: l("শীঘ্রই যুক্ত হবে", "To be added soon"),
    photoPending: l("ছবি যুক্ত হবে", "Photo to be added"),
    namePending: l("নাম যুক্ত হবে", "Name to be added"),
    pendingNote: l(
      "সদস্যদের ছবি ও তথ্য শীঘ্রই যুক্ত করা হবে।",
      "Member photos and details will be added soon.",
    ),
    members: [
      { key: "president", role: l("সভাপতি", "President") },
      { key: "vice", role: l("সহ-সভাপতি", "Vice President") },
      { key: "general", role: l("সাধারণ সম্পাদক", "General Secretary") },
      { key: "joint", role: l("যুগ্ম সম্পাদক", "Joint Secretary") },
      { key: "treasurer", role: l("কোষাধ্যক্ষ", "Treasurer") },
      { key: "cultural", role: l("সাংস্কৃতিক সম্পাদক", "Cultural Secretary") },
    ],
  },

  pujaOrganizers: {
    yearLabel: l("পূজা আয়োজকদের বছর নির্বাচন করুন", "Select puja organizer year"),
    departmentLabel: l("বিভাগ", "Department"),
    sessionLabel: l("সেশন", "Session"),
    mobileLabel: l("মোবাইল", "Mobile"),
    photoPending: l("ছবি যুক্ত হবে", "Photo to be added"),
    emptyTitle: l("এই বছরের কোনো পূজা আয়োজক নেই", "No puja organizers for this year"),
    emptyNote: l(
      "নির্বাচিত বছরের পূজা আয়োজকদের তথ্য শীঘ্রই যুক্ত করা হবে।",
      "Details for the selected year will be added soon.",
    ),
  },

  donation: {
    eyebrow: l("অনুদান", "Donation"),
    title: l("অনুদানের স্বচ্ছতা", "Donation Transparency"),
    titleFirst: l("অনুদানের", "Donation"),
    titleHighlight: l("স্বচ্ছতা", "Transparency"),
    description: l(
      "প্রতিটি অনুদান ও খরচের হিসাব আমরা সবার সামনে খোলা রাখতে চাই।",
      "We want every donation and expense to be open for everyone to see.",
    ),
    donateNow: l("অনুদান দিন", "Donate Now"),
    donateTitle: l("অনুদান দিন", "Donate Now"),
    donateTitleFirst: l("অনুদান", "Donate"),
    donateTitleHighlight: l(" দিন", " Now"),
    donateDescription: l(
      "আপনার সামর্থ্য অনুযায়ী অনুদান ও প্রণামি প্রদান করে এই মহতী আয়োজনের অংশীদার হোন। আপনাদের প্রতিটি সহযোগিতা আমাদের আয়োজনকে আরও সুন্দর ও সফল করে তুলবে।",
      "Be part of this noble event by giving a donation or pranami according to your ability. Your support makes our event more beautiful and successful.",
    ),
    placeholderBadge: l("প্লেসহোল্ডার", "Placeholder"),
    pendingNote: l(
      "নিচের সব তথ্য প্লেসহোল্ডার। প্রকৃত হিসাব প্রকাশিত হলে এখানে হালনাগাদ করা হবে।",
      "All figures below are placeholders. Real accounts will be published here once available.",
    ),
    pendingValue: l("প্রকাশের অপেক্ষায়", "Awaiting publication"),
    stats: [
      { key: "total", label: l("মোট অনুদান", "Total Donation") },
      { key: "expenses", label: l("মোট খরচ", "Total Expenses") },
      { key: "balance", label: l("অবশিষ্ট ব্যালেন্স", "Remaining Balance") },
    ],
    income: l("আয়ের বিবরণ", "Income Details"),
    expense: l("ব্যয়ের বিবরণ", "Expense Details"),
    columns: {
      date: l("তারিখ", "Date"),
      description: l("বিবরণ", "Description"),
      amount: l("পরিমাণ", "Amount"),
    },
    receipts: l("অনুদানের রসিদ ও প্রমাণ", "Donation Receipts & Proof"),
    receiptPlaceholder: l("রসিদ / প্রমাণ যুক্ত হবে", "Receipt / proof to be added"),
    methodsTitle: l("অনুদান পাঠানোর মাধ্যম", "Ways to Donate"),
    methodsNote: l(
      "অনুদান পাঠানোর নির্দেশনা চূড়ান্ত হলে এখানে প্রকাশ করা হবে।",
      "Donation instructions will be published here once finalised.",
    ),
    methods: [
      { key: "mobile", title: l("মোবাইল ব্যাংকিং", "Mobile Banking") },
      { key: "bank", title: l("ব্যাংক ট্রান্সফার", "Bank Transfer") },
      { key: "direct", title: l("সরাসরি জমা", "In Person") },
    ],
    methodPending: l("বিস্তারিত তথ্য শীঘ্রই যুক্ত হবে", "Details coming soon"),
    directContactLabel: l("জমার জন্য যোগাযোগ করুন", "Contact for deposit"),
    directContactNumber: "019002205965",
    mobileProviders: [
      { key: "bkash", name: l("বিকাশ", "bKash"), number: "019002205965" },
      { key: "nagad", name: l("নগদ", "Nagad"), number: "019002205965" },
    ],
    lockedBadge: l("নিবন্ধন প্রয়োজন", "Registration required"),
    lockedTitle: l("অনুদানের স্বচ্ছতা", "Donation Transparency"),
    lockedTitleFirst: l("অনুদানের", "Donation"),
    lockedTitleHighlight: l("স্বচ্ছতা", "Transparency"),
    lockedNote: l(
      "আমাদের অনুদানের বিস্তারিত দেখতে নিবন্ধন করুন।",
      "Register to see the details of our donations.",
    ),
    lockedCta: l("রেজিস্ট্রেশন করুন", "Register Now"),
    lockedLogin: l("লগইন করুন", "Log in"),
    lockedFooter: l(
      "একই ব্রাউজার থেকে দেখলে পরেও হিসাব দেখতে পাবেন।",
      "Your registration is remembered in this browser.",
    ),
    unlockedBadge: l("নিবন্ধিত সদস্য", "Registered member"),
    unlockedAs: l("স্বাগতম", "Welcome"),
  },

  join: {
    title: l("আমাদের পরিবারের অংশ হোন", "Become Part of Our Family"),
    titleFirst: l("আমাদের পরিবা", "Become Part of Our Fam"),
    titleHighlight: l("রের অংশ হোন", "ily"),
    description: l(
      "টিজিপিআই সনাতনী কমিউনিটির সদস্য হয়ে ঐক্য, সংস্কৃতি ও সহযোগিতার এই পথচলায় আমাদের সঙ্গী হোন। আমাদের গ্রুপে যুক্ত হয়ে সব আপডেট ও আয়োজনের খবর পান।",
      "Join the TGPI Sanatani Community and walk with us on this journey of unity, culture and cooperation. Connect with our groups to get every update and event news.",
    ),
    facebook: l("ফেসবুক গ্রুপ", "Facebook Group"),
    messenger: l("মেসেঞ্জার গ্রুপ", "Messenger Group"),
    whatsapp: l("হোয়াটসঅ্যাপ", "WhatsApp"),
    whatsappGroup: l("হোয়াটসঅ্যাপ গ্রুপ", "WhatsApp Group"),
    whatsappNumber: l("০১৭৬২৪১১৬৯৮", "01762411698"),

    formTitle: l("যোগদানের আবেদন", "Join Request"),
    formNote: l(
      "নিচের তথ্য পূরণ করে জমা দিন। আপনার তথ্য আমাদের ডেটাবেসে সংরক্ষিত হবে। এরপর আপনি সদস্য ড্যাশবোর্ড পাবেন।",
      "Fill in the form and press send. Your details are saved in our database. You then get a member dashboard.",
    ),
    formLabels: {
      name: l("নাম", "Name"),
      roll: l("রোল", "Roll"),
      department: l("ডিপার্টমেন্ট", "Department"),
      semester: l("সেমিস্টার", "Semester"),
      shift: l("শিফট", "Shift"),
      group: l("গ্রুপ", "Group"),
      whatsapp: l("হোয়াটসঅ্যাপ নম্বর", "WhatsApp Number"),
      email: l("জিমেইল", "Gmail"),
      password: l("পাসওয়ার্ড", "Password"),
    },
    formPlaceholders: {
      name: l("পূর্ণ নাম", "Full name"),
      roll: l("রোল নম্বর", "Roll number"),
      department: l("যেমন: কম্পিউটার", "e.g. Computer"),
      group: l("গ্রুপের নাম", "Group name"),
      whatsapp: l("01XXXXXXXXX", "01XXXXXXXXX"),
      email: l("example@gmail.com", "example@gmail.com"),
      password: l("কমপক্ষে ৮ অক্ষর", "At least 8 characters"),
      select: l("নির্বাচন করুন", "Select"),
    },
    shifts: [
      l("প্রথম শিফট", "First Shift"),
      l("দ্বিতীয় শিফট", "Second Shift"),
    ],
    formSubmit: l("রেজিস্ট্রেশন করুন", "Register"),
    formSaving: l("সংরক্ষণ হচ্ছে…", "Saving…"),
    formSuccess: l(
      "রেজিস্ট্রেশন অনুরোধ জমা হয়েছে। অনুমোদনের পর লগইন করতে পারবেন।",
      "Your registration request was submitted. You can log in after approval.",
    ),
    formWaiting: l(
      "অ্যাডমিনের অনুমোদনের জন্য অপেক্ষা করুন। অনুমোদনের পর লগইন করতে পারবেন।",
      "Wait for admin approval. You can log in after approval.",
    ),
    formError: l(
      "সব ঘর সঠিকভাবে পূরণ করুন। সঠিক জিমেইল, কমপক্ষে ৮ অক্ষরের পাসওয়ার্ড ও ১১ সংখ্যার হোয়াটসঅ্যাপ নম্বর দিন।",
      "Fill every field. Give a valid Gmail, a password of at least 8 characters and an 11-digit WhatsApp number.",
    ),
    formDuplicate: l(
      "এই রোল, জিমেইল বা হোয়াটসঅ্যাপ নম্বর দিয়ে আগে থেকেই রেজিস্ট্রেশন আছে।",
      "This roll, Gmail or WhatsApp number is already registered.",
    ),
    formSaveError: l(
      "দুঃখিত, তথ্য সংরক্ষণ করা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।",
      "Sorry, your details could not be saved. Check your connection and try again.",
    ),
  },
} as const;
