import { NewsArticle, Book, PartnerType, AwardItem, HistoryMilestone, JobOpportunity } from './types';

export const presentationData = {
  mission: 'To enable blind or deaf children, child welfare beneficiaries, and those seeking cultural enrichment to integrate successfully into Cambodian society through specialized education, protection, and artistic empowerment.',
  vision: 'A Cambodia where every child, regardless of physical ability or socioeconomic background, has access to quality education, safe shelter, and the freedom to express their artistic and cultural identity.',
  values: [
    {
      title: 'Dignity & Respect',
      description: 'We believe every child is born with inherent value and deserves a life of dignity, free from discrimination and neglect.'
    },
    {
      title: 'Sustainability',
      description: 'Our solutions are built to last. We integrate our special education programs directly into the Cambodian national school curriculum for long-term impact.'
    },
    {
      title: 'Cultural Heritage',
      description: 'We honor and preserve Cambodia’s rich cultural identity, using traditional arts and performance as a tool for therapy, expression, and national pride.'
    },
    {
      title: 'Integrity & Transparency',
      description: 'We maintain the highest standards of financial accountability, governance, and reporting for our donors, partners, and the children we serve.'
    }
  ],
  keyStats: [
    { label: 'Children Supported Annually', value: '3,000+' },
    { label: 'Special Education Schools Created', value: '5' },
    { label: 'Years of Grassroots Impact', value: '30+' },
    { label: 'Staff & Educators in Cambodia', value: '250+' }
  ]
};

export const historyMilestones: HistoryMilestone[] = [
  {
    year: '1991',
    title: 'The Spark in Site II Camp',
    description: 'Krousar Thmey ("New Family" in Khmer) is founded by Benoît Duchâteau-Arminjon in the Site II refugee camp on the Thai-Cambodian border, originally assisting orphaned and vulnerable children.'
  },
  {
    year: '1993',
    title: 'First School for the Blind',
    description: 'The foundation establishes Cambodia’s very first school for blind children in Phnom Penh, developing a brand new Khmer Braille system.'
  },
  {
    year: '1997',
    title: 'First School for the Deaf',
    description: 'Recognizing a massive gap, Krousar Thmey starts the first school for deaf children, creating a standardized Cambodian Sign Language (CSL).'
  },
  {
    year: '2002',
    title: 'Child Welfare Integration',
    description: 'Launch of family reintegration, family-style group homes, and street children protection centers across key provinces including Siem Reap and Battambang.'
  },
  {
    year: '2012',
    title: 'UNESCO Recognition',
    description: 'Awarded the UNESCO-Hamdan bin Rashid Al-Maktoum Prize for Outstanding Practice and Performance in Enhancing the Effectiveness of Teachers.'
  },
  {
    year: '2019',
    title: 'National Integration Milestone',
    description: 'A historic achievement: the five Special Education Schools are officially integrated into the Cambodian Ministry of Education, Youth and Sport (MoEYS), transitioning teachers into public servants.'
  },
  {
    year: '2024',
    title: 'Digital Horizon',
    description: 'Launch of accessible digital educational tools, inclusive e-learning apps, and the widespread scaling of Cambodian Sign Language комитет online resources.'
  }
];

export const awardsData: AwardItem[] = [
  {
    id: 'award-1',
    year: '2012',
    title: 'UNESCO-Hamdan bin Rashid Al-Maktoum Prize',
    authority: 'UNESCO',
    description: 'Awarded in Paris for outstanding practices and performance in developing special education programs and teaching methodologies for sensory-impaired children.'
  },
  {
    id: 'award-2',
    year: '2015',
    title: 'World’s Children’s Prize',
    authority: 'WCP Foundation (Sweden)',
    description: 'Often called the "Children’s Nobel Prize," presented to founder Benoît Duchâteau-Arminjon by H.M. Queen Silvia of Sweden for his 25-year fight for deaf and blind children.'
  },
  {
    id: 'award-3',
    year: '2018',
    title: 'Royal Order of Sahametrei (Grand Cross)',
    authority: 'Royal Government of Cambodia',
    description: 'The highest national decoration awarded to foreign nationals, conferred by Prime Minister Hun Sen in recognition of outstanding humanitarian services to Cambodian children.'
  },
  {
    id: 'award-4',
    year: '2021',
    title: 'Inspirational NGO of the Decade',
    authority: 'Cooperation Committee for Cambodia (CCC)',
    description: 'Recognized for excellent NGO governance, accountability, and the monumental successful transfer of schools to the public sector.'
  }
];

export const partnersData: PartnerType[] = [
  {
    id: 'partner-1',
    name: 'Ministry of Education, Youth and Sport (MoEYS)',
    logoUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=200',
    category: 'Institutional',
    description: 'Our primary government counterpart, facilitating the national curriculum integration of special schools.'
  },
  {
    id: 'partner-2',
    name: 'The L’Occitane Foundation',
    logoUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=200',
    category: 'Corporate',
    description: 'Generous supporter of screening, glasses distribution, and early eye care programs across rural Cambodia.'
  },
  {
    id: 'partner-3',
    name: 'French Development Agency (AFD)',
    logoUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=200',
    category: 'Institutional',
    description: 'Co-funding our transition initiatives and supporting vocational training for youth leaving our programs.'
  },
  {
    id: 'partner-4',
    name: 'Sinn Sisamouth Association',
    logoUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=200',
    category: 'NGO',
    description: 'Collaborates with our cultural development program to preserve traditional melodies and musical heritages.'
  },
  {
    id: 'partner-5',
    name: 'Swiss Agency for Development and Cooperation',
    logoUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=200',
    category: 'Institutional',
    description: 'Supports child protection services and educational equality in the northwestern provinces.'
  },
  {
    id: 'partner-6',
    name: 'ConnecToCambodia Foundation',
    logoUrl: 'https://images.unsplash.com/photo-1559027615-cd9995a0c968?q=80&w=200',
    category: 'NGO',
    description: 'Drives infrastructure development and digital lab deployments for our blind and deaf secondary students.'
  }
];

export const transparencyData = {
  narrative: 'We operate under a strict policy of full financial accountability. Our accounts are audited annually by Baker Tilly, an independent international auditing firm. Over 87% of all received funds go directly into our field programs in Cambodia.',
  allocations: [
    { name: 'Special Education for Deaf/Blind', value: 45, color: '#808000' },
    { name: 'Child Welfare & Protection', value: 28, color: '#CC7000' },
    { name: 'Cultural & Artistic Programs', value: 14, color: '#A64B2A' },
    { name: 'Administration & Governance', value: 8, color: '#4A4D19' },
    { name: 'Fundraising & Communications', value: 5, color: '#D4AF37' }
  ],
  sources: [
    { name: 'Institutional & Govt Grants', value: 40, color: '#808000' },
    { name: 'Corporate Foundations', value: 30, color: '#CC7000' },
    { name: 'Individual Donations', value: 18, color: '#A64B2A' },
    { name: 'Merchandising & Sales (Books)', value: 7, color: '#4A4D19' },
    { name: 'Other Revenue', value: 5, color: '#D4AF37' }
  ],
  governanceTeam: [
    { name: 'Mr. Benoît Duchâteau-Arminjon', role: 'Founder & Honorary Chairman' },
    { name: 'Mrs. Chanthol Oung', role: 'Executive President (Cambodia)' },
    { name: 'Mr. Pierre-Henri de Viry', role: 'Treasurer (France)' },
    { name: 'Dr. Kim Srun', role: 'Advisory Board / Pediatric Specialist' }
  ]
};

export const programsData = {
  childWelfare: {
    heroImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200',
    title: 'Child Welfare & Protection',
    tagline: 'Providing shelter, family stability, and reintegration paths for children in distress.',
    objectives: 'We shield children from exploitation, extreme poverty, and abuse. We believe children thrive best in a supportive family environment, which is why residential care is always our last resort.',
    pillars: [
      {
        title: 'Family Reintegration',
        description: 'We conduct rigorous tracing and mediation to return children safely to their biological families or relatives, backed by ongoing food, school supply, and financial micro-grants.'
      },
      {
        title: 'Family-Style Group Homes',
        description: 'For children who absolutely cannot return home, we operate small, family-style group homes with a dedicated housemother, giving children a safe, warm, and structured upbringing.'
      },
      {
        title: 'Street-Children Protection',
        description: 'Our drop-in centers in Siem Reap provide immediate safety, warm meals, hygiene facilities, basic medical check-ups, and non-formal education to children living on the streets.'
      }
    ]
  },
  deafBlind: {
    heroImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200',
    title: 'Education for Deaf or Blind Children',
    tagline: 'Pioneering sensory-inclusive education and integration into national systems.',
    objectives: 'Before Krousar Thmey, deaf or blind children in Cambodia had zero access to formal schooling. We built the complete framework from scratch: writing Braille, standardizing Sign Language, and publishing textbooks.',
    pillars: [
      {
        title: '5 Specialized Schools',
        description: 'We established and equipped 5 state-of-the-art special schools in Phnom Penh, Siem Reap, Battambang, and Kampong Cham, serving students from kindergarten to Grade 12.'
      },
      {
        title: 'Khmer Braille & Cambodian Sign Language',
        description: 'We created the official Khmer Braille code and established the Cambodian Sign Language Committee, standardizing vocabulary and developing a sign dictionary of over 3,000 signs.'
      },
      {
        title: 'Teacher Training & Inclusion',
        description: 'We train public educators in specialized pedagogy and facilitate the transition of sensory-impaired students into mainstream public schools, providing continuous local tutoring.'
      },
      {
        title: 'Hearing & Vision Screening',
        description: 'We run community healthcare screenings in rural villages, distributing hearing aids, custom glasses, and conducting pediatric surgeries through specialized partnerships.'
      }
    ]
  },
  cultural: {
    heroImage: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=1200',
    title: 'Cultural & Artistic Development',
    tagline: 'Reviving ancient Khmer traditions to heal, empower, and build identity.',
    objectives: 'In a nation recovering from trauma, cultural connection is therapeutic. We utilize ancient Khmer music, dance, shadow puppetry, and plastic arts to empower children with pride and creative avenues.',
    pillars: [
      {
        title: 'Traditional Music (Pinpeat & Mohori)',
        description: 'Children learn to master ancient Cambodian instruments like the Roneat (xylophone), Kong Vong (gong circles), and Tro (fiddle), preserving invaluable national heritages.'
      },
      {
        title: 'Khmer Classical & Folk Dance',
        description: 'Under classical masters, students practice the graceful gestures of Apsara dancing and the energetic, storytelling movements of traditional agricultural folk dances.'
      },
      {
        title: 'Shadow Theater & Sbek Thom',
        description: 'Our schools teach the creation and orchestration of large leather shadow puppets, bringing stories from the Reamker (Cambodian Ramayana) to life.'
      },
      {
        title: 'Arts as Therapy',
        description: 'Weekly painting, clay sculpture, and handicraft sessions provide a gentle, non-verbal channel for children to process emotional hurdles and express their imagination.'
      }
    ]
  }
};

export const volunteerOpportunities = {
  pathways: [
    {
      title: 'Skills Transfer in Cambodia',
      duration: '6 to 24 months',
      description: 'We seek experienced professionals in Special Needs Education, Speech Therapy, Occupational Therapy, Sign Language interpretation, and NGO Administration to work directly with our Khmer teams.',
      requirements: 'Professional qualifications in the relevant field, minimum 2 years of work experience, adaptability to tropical climates, and fluency in English or French.'
    },
    {
      title: 'International Branch Support',
      duration: 'Ongoing / Flexible',
      description: 'Support our advocacy, event planning, translation, and fundraising efforts in France, Switzerland, Singapore, or remotely. Ideal for students, professionals, or retirees.',
      requirements: 'Enthusiasm, collaborative spirit, and a passion for supporting child welfare and disability rights.'
    }
  ],
  jobPostings: [
    {
      id: 'job-1',
      title: 'Specialized Educator Trainer',
      department: 'Special Education Programs',
      location: 'Phnom Penh & Battambang, Cambodia',
      type: 'Volunteer/Long-term Volunteer Contract',
      description: 'Train local public school teachers on differentiated instruction methodologies for deaf or hearing-impaired children.',
      requirements: [
        'Degree in Special Education or Speech Therapy',
        'At least 3 years experience teaching deaf children',
        'Excellent facilitation and training skills',
        'Willingness to learn conversational Khmer'
      ]
    },
    {
      id: 'job-2',
      title: 'Communication & Media Officer',
      department: 'Advocacy & Fundraising',
      location: 'Siem Reap HQ, Cambodia',
      type: 'Full-time Staff Contract',
      description: 'Lead content generation, photograph field missions, write impact newsletters, and curate our social platforms in English and Khmer.',
      requirements: [
        'Degree in Communications, Journalism, or Marketing',
        'Strong photography and graphic design skills (Canva, Adobe suite)',
        'Fluency in English (Khmer fluency is a massive asset)',
        'Cultural sensitivity and experience in developing contexts'
      ]
    },
    {
      id: 'job-3',
      title: 'Volunteer Grant Writer',
      department: 'Resources & Fundraising',
      location: 'Remote / Switzerland or France Branch',
      type: 'Part-time Volunteer (Flexible)',
      description: 'Research grant opportunities, write letters of inquiry, and co-develop proposals for institutional foundations in Europe.',
      requirements: [
        'Prior experience in successful grant writing or fundraising',
        'Outstanding written English or French',
        'Able to dedicate 5-10 hours per week reliably'
      ]
    }
  ]
};

export const booksCatalog: Book[] = [
  {
    id: 'book-1',
    title: 'Healing Cambodia: The Krousar Thmey Journey',
    author: 'Benoît Duchâteau-Arminjon',
    price: '$24.99',
    description: 'The gripping, heartfelt autobiography of our founder, charting his arrival at the refugee camps on the Thai border, the birth of "New Family," and the three-decade battle to secure education for Cambodia’s forgotten children.',
    coverUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=400',
    details: [
      'Pages: 312 pages with archival color photographs',
      'Format: Softcover, high-quality gloss photo paper inserts',
      'Language: Available in English, French ("Un Sourire au Cambodge"), and Khmer',
      '100% of proceeds fund child welfare centers'
    ]
  },
  {
    id: 'book-2',
    title: 'Monsieur Rathanak: A Sign of Hope',
    author: 'Krousar Thmey Publications',
    price: '$14.99',
    description: 'A deeply moving illustrated children’s book telling the true story of Rathanak, a deaf boy from a remote Pursat village who discovers Cambodian Sign Language, finds his voice, and grows up to become an inspirational national sign committee trainer.',
    coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=400',
    details: [
      'Pages: 44 pages with traditional Khmer watercolors',
      'Format: Inscribed in dual English and Cambodian Sign Language graphics',
      'Audience: Perfect for classrooms and children aged 6 to 12',
      'Co-published with AFD support'
    ]
  }
];

export const newsArticles: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'A Landmark Victory: 5 Special Schools Fully Integrated into Cambodian Public System',
    date: 'June 15, 2024',
    category: 'Press Release',
    excerpt: 'The Ministry of Education (MoEYS) and Krousar Thmey celebrated the final, successful transfer of all sensory-impaired specialized schools into public operations.',
    content: 'Phnom Penh – In a historic step for educational equity, Krousar Thmey and the Ministry of Education, Youth and Sport (MoEYS) held a national ceremony to mark the complete integration of the five Special Education Schools into the Cambodian public schooling network. Over 250 teachers and specialized educational staff have officially entered the civil service ranks. This ensures permanent, state-funded special needs education in Cambodia, fulfilling Krousar Thmey’s core mission of sustainable grassroots handovers.',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800',
    author: 'Communications Team',
    readTime: '5 min read'
  },
  {
    id: 'news-2',
    title: 'Bridging Silence: The 2024 Cambodian Sign Language Committee Symposium',
    date: 'May 28, 2024',
    category: 'Event',
    excerpt: 'Linguists, deaf community leaders, and educators gathered in Siem Reap to approve 150 new science and digital terminology signs.',
    content: 'Siem Reap – The annual symposium of the Cambodian Sign Language Committee (CSLC) successfully concluded with the formal ratification of 150 new technical and scientific signs, expanding the national sign dictionary. The new lexicon introduces terms vital for high-school science curriculums and modern computer usage, breaking down crucial learning barriers for deaf secondary students nationwide. Live sign-language tutorials and interactive digital vocabulary guides were launched during the closing gala.',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800',
    author: 'Deaf Education Program',
    readTime: '4 min read'
  },
  {
    id: 'news-3',
    title: 'Apsara in the Light: Special Needs Children Shine at the Chaktomuk Theater',
    date: 'April 10, 2024',
    category: 'Impact Story',
    excerpt: 'Blind and deaf performers brought traditional Khmer music and dances to life, receiving a standing ovation from regional delegates.',
    content: 'Phnom Penh – The Chaktomuk Conference Hall erupted in thunderous applause as 45 students from our cultural and artistic development program staged an immersive traditional performance. Highlights included blind musicians playing complex Pinpeat arrangements entirely from memory and deaf dancers synchronizing their beautiful Apsara gestures to visual bass cues on stage. The event successfully raised over $12,000 for children’s medical screening kits.',
    imageUrl: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=800',
    author: 'Cultural Program Director',
    readTime: '3 min read'
  },
  {
    id: 'news-4',
    title: 'Expanding Our Reach: Mobile Eye Screenings Launched in Stung Treng Province',
    date: 'March 14, 2024',
    category: 'Announcement',
    excerpt: 'In partnership with the L’Occitane Foundation, our medical team deployed a mobile clinic to check primary students in remote border communities.',
    content: 'Stung Treng – Krousar Thmey’s mobile healthcare team, in partnership with local health departments, successfully conducted eyesight and hearing screenings for over 1,200 school children in remote border districts. Over 85 custom prescription glasses were fitted on-site, and 12 children with cataract diagnoses were scheduled for fully-funded specialized treatments in Siem Reap. Early sensory intervention transforms children’s academic futures, and we are committed to keeping rural screenings completely accessible.',
    imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=800',
    author: 'Medical screening team',
    readTime: '4 min read'
  }
];

export const annualReports = [
  { year: '2023', title: 'Annual Activity & Financial Report', size: '4.8 MB', downloadUrl: '#' },
  { year: '2022', title: 'Resilience and Growth: Annual Report', size: '5.2 MB', downloadUrl: '#' },
  { year: '2021', title: 'Celebrating 30 Years of New Family', size: '6.1 MB', downloadUrl: '#' },
  { year: '2020', title: 'Crisis Response and Inclusivity Study', size: '3.9 MB', downloadUrl: '#' }
];

export const mediaAssets = [
  { title: 'Special Schools Classroom', type: 'Image', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600' },
  { title: 'Khmer Traditional Xylophone (Roneat)', type: 'Image', url: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=600' },
  { title: 'Pinpeat Orchestra Presentation', type: 'Image', url: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=600' },
  { title: 'Hands-on Clay Therapy Program', type: 'Image', url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600' },
  { title: 'Mobile Screening Campaign in Kampong Thom', type: 'Image', url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600' },
  { title: 'Official Logo and Press Release Kit (2024)', type: 'PDF Press Kit', url: '#' }
];

export const contactsData = {
  cambodia: {
    title: 'Krousar Thmey Cambodia (HQ)',
    address: 'Street 201R, Kouk Chloes Village, Sangkat Kork Kleang, Khan Sen Sok, Phnom Penh, Cambodia',
    email: 'cambodia@krousar-thmey.org',
    phone: '+855 (0) 23 880 503',
    hours: 'Mon - Fri: 8:00 AM - 5:00 PM',
    mapIframe: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.770701198516!2d104.8519126!3d11.5682855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310951a566666667%3A0xe5a3ef4fbb4e2d35!2sKrousar%20Thmey%20School!5e0!3m2!1sen!2skh!4v1700000000000!5m2!1sen!2skh'
  },
  france: {
    title: 'Krousar Thmey France',
    address: '47 Rue de la Glacière, 75013 Paris, France',
    email: 'france@krousar-thmey.org',
    phone: '+33 (0) 1 45 35 15 15',
    hours: 'Mon - Fri: 9:00 AM - 6:00 PM'
  },
  singapore: {
    title: 'Krousar Thmey Singapore',
    address: '10 Anson Road, #26-04 International Plaza, Singapore 079903',
    email: 'singapore@krousar-thmey.org',
    phone: '+65 6223 9151',
    hours: 'By Appointment Only'
  },
  switzerland: {
    title: 'Krousar Thmey Suisse',
    address: 'Rue de la Faucille 12, 1201 Genève, Switzerland',
    email: 'suisse@krousar-thmey.org',
    phone: '+41 (0) 22 734 23 23',
    hours: 'Mon - Thu: 9:00 AM - 4:00 PM'
  }
};
