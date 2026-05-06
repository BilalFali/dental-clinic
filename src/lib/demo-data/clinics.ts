export interface Doctor {
  id: string; name: string; title: string; specialty: string;
  bio: string; photo: string; credentials: string[];
  languages: string[]; yearsExp: number;
}
export interface Service {
  id: string; slug: string; icon: string; name: string;
  shortDesc: string; duration: string; price: string;
  category: string; image: string;
}
export interface Review {
  id: string; author: string; rating: number; text: string;
  date: string; source: 'Google' | 'Facebook';
}
export interface GalleryItem {
  id: string; before: string; after: string; treatment: string; category: string;
}
export interface FAQ { id: string; question: string; answer: string; category: string; }
export interface BlogPost {
  id: string; slug: string; title: string; excerpt: string;
  date: string; readTime: number; image: string; category: string;
}
export interface ClinicProfile {
  id: string; name: string; tagline: string; address: string;
  phone: string; email: string; whatsapp: string; currency: string;
  googleMapsUrl: string; googleMapsEmbed: string;
  facebookUrl: string; instagramUrl: string;
  lat: number; lng: number; hours: string; fridayClosed: boolean;
  doctors: Doctor[]; services: Service[]; reviews: Review[];
  gallery: GalleryItem[]; faqs: FAQ[]; blogPosts: BlogPost[];
  stats: { patients: number; rating: number; reviewsCount: number; yearsInBusiness: number };
}
const I = {
  dm1: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face',
  dm2: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
  df1: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
  df2: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face',
  df3: 'https://images.unsplash.com/photo-1643297654416-05795d62e39b?w=400&h=400&fit=crop&crop=face',
  c1: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop',
  c2: 'https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=800&h=600&fit=crop',
  s1: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&h=600&fit=crop',
  s2: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=600&h=600&fit=crop',
  s3: 'https://images.unsplash.com/photo-1571942676516-bcab84649e44?w=600&h=600&fit=crop',
  s4: 'https://images.unsplash.com/photo-1570544820237-b4d01c35f0f4?w=600&h=600&fit=crop',
  t1: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
  t2: 'https://images.unsplash.com/photo-1576671414121-aa2d60f48a1a?w=600&h=400&fit=crop',
};
const SVC: Service[] = [
  { id:'cleaning',slug:'teeth-cleaning',icon:'🦷',name:'Teeth Cleaning & Prevention',shortDesc:'Professional cleaning to remove plaque, tartar and stains.',duration:'45–60 min',price:'From €80',category:'preventive',image:I.t1 },
  { id:'whitening',slug:'teeth-whitening',icon:'✨',name:'Teeth Whitening',shortDesc:'Professional in-office or take-home whitening for a brilliant smile.',duration:'60–90 min',price:'From €200',category:'cosmetic',image:I.s1 },
  { id:'implants',slug:'dental-implants',icon:'🔬',name:'Dental Implants',shortDesc:'Premium titanium implants to replace missing teeth with natural results.',duration:'90–120 min',price:'From €800',category:'restorative',image:I.t2 },
  { id:'orthodontics',slug:'orthodontics-braces',icon:'😁',name:'Orthodontics & Braces',shortDesc:'Braces and clear aligners to straighten teeth and perfect your bite.',duration:'12–24 months',price:'From €1,500',category:'orthodontics',image:I.s2 },
  { id:'rootcanal',slug:'root-canal',icon:'💊',name:'Root Canal Treatment',shortDesc:'Pain-free root canal therapy to save infected teeth.',duration:'60–90 min',price:'From €250',category:'restorative',image:I.c1 },
  { id:'pediatric',slug:'pediatric-dentistry',icon:'👶',name:'Pediatric Dentistry',shortDesc:'Gentle child-friendly dental care in a welcoming environment.',duration:'30–45 min',price:'From €60',category:'pediatric',image:I.s3 },
  { id:'cosmetic',slug:'cosmetic-dentistry',icon:'💎',name:'Cosmetic Dentistry',shortDesc:'Veneers, bonding and smile makeovers for the smile you dream of.',duration:'60–120 min',price:'From €350',category:'cosmetic',image:I.s4 },
  { id:'emergency',slug:'emergency-dental-care',icon:'🚨',name:'Emergency Dental Care',shortDesc:'Urgent same-day appointments for toothaches and dental trauma.',duration:'30–60 min',price:'From €100',category:'emergency',image:I.c2 },
];
const GAL: GalleryItem[] = [
  { id:'g1',before:I.s1,after:I.s2,treatment:'Teeth Whitening',category:'cosmetic' },
  { id:'g2',before:I.s3,after:I.s4,treatment:'Orthodontics',category:'orthodontics' },
  { id:'g3',before:I.t1,after:I.t2,treatment:'Dental Implants',category:'restorative' },
  { id:'g4',before:I.s2,after:I.s1,treatment:'Cosmetic Veneers',category:'cosmetic' },
  { id:'g5',before:I.t2,after:I.t1,treatment:'Full Mouth Restoration',category:'restorative' },
  { id:'g6',before:I.s4,after:I.s3,treatment:'Clear Aligners',category:'orthodontics' },
];
const FAQ_LIST: FAQ[] = [
  { id:'f1',question:'How often should I visit the dentist?',answer:'We recommend visiting every 6 months for routine cleaning and check-up.',category:'general' },
  { id:'f2',question:'Is teeth whitening safe?',answer:'Yes — professional whitening under dental supervision is completely safe. We use clinically approved products that protect your enamel.',category:'treatments' },
  { id:'f3',question:'How long do dental implants last?',answer:'With proper care, dental implants can last a lifetime. The crown typically lasts 15–25 years before needing replacement.',category:'treatments' },
  { id:'f4',question:'Do you accept insurance?',answer:'Yes, we work with most major insurance providers. Contact us with your insurance details and we will verify your coverage.',category:'pricing' },
  { id:'f5',question:'How do I book an emergency appointment?',answer:'Call us directly or send a WhatsApp message. We keep slots open every day for dental emergencies.',category:'appointments' },
  { id:'f6',question:'Is root canal treatment painful?',answer:'Modern root canal treatment is no more uncomfortable than getting a filling. We use advanced anesthesia techniques.',category:'treatments' },
  { id:'f7',question:'What age should children first visit a dentist?',answer:"We recommend the first visit when your child's first tooth appears, or by their first birthday.",category:'general' },
  { id:'f8',question:'How long does teeth whitening last?',answer:'Professional whitening typically lasts 1–3 years depending on diet and habits.',category:'treatments' },
  { id:'f9',question:'Can I get same-day crowns?',answer:'Yes! We have CEREC technology for same-day ceramic crowns — no temporaries, no second visit.',category:'treatments' },
  { id:'f10',question:'What payment options do you offer?',answer:'We accept cash, all major credit cards, and offer 0% interest payment plans for larger treatments.',category:'pricing' },
];
const BLOG: BlogPost[] = [
  { id:'b1',slug:'why-regular-checkups-matter',title:'5 Reasons Regular Dental Check-Ups Are Essential',excerpt:'Prevention is always better than cure. Discover why skipping your biannual dental visit can cost you much more.',date:'2025-04-10',readTime:4,image:I.c1,category:'tips' },
  { id:'b2',slug:'teeth-whitening-guide',title:'Professional vs. At-Home Teeth Whitening: What Really Works?',excerpt:"With dozens of whitening products on the market, it's hard to know what actually delivers results.",date:'2025-03-22',readTime:6,image:I.s1,category:'treatments' },
  { id:'b3',slug:'dental-implants-faq',title:'Everything You Need to Know About Dental Implants in 2025',excerpt:'Implants are the gold standard for replacing missing teeth — but are they right for you?',date:'2025-03-05',readTime:8,image:I.t2,category:'guides' },
  { id:'b4',slug:'children-oral-health',title:"Building Healthy Smile Habits in Children: A Parent's Guide",excerpt:'The habits children develop early set the foundation for a lifetime of dental health.',date:'2025-02-14',readTime:5,image:I.s3,category:'guides' },
  { id:'b5',slug:'anxiety-free-dentistry',title:"How to Overcome Dental Anxiety — Our Patients' Top Tips",excerpt:'Dental anxiety affects 1 in 4 adults. Our team shares proven strategies for a stress-free visit.',date:'2025-01-28',readTime:5,image:I.c2,category:'tips' },
];
export const clinics: ClinicProfile[] = [
  { id:'dently-paris',name:'Dently Clinic Paris',tagline:"Votre sourire, notre chef-d'œuvre",address:'15 Rue de Rivoli, 75004 Paris, France',phone:'+33 1 23 45 67 89',email:'bonjour@dently-paris.fr',whatsapp:'33612345678',currency:'EUR',googleMapsUrl:'https://maps.google.com/?q=15+Rue+de+Rivoli+Paris',googleMapsEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.99!2d2.3464!3d48.8537!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b70f%3A0x40b82c3688c9460!2sParis!5e0!3m2!1sen!2sfr!4v1',facebookUrl:'https://facebook.com',instagramUrl:'https://instagram.com',lat:48.8537,lng:2.3465,hours:'Mon–Sat: 8:00–19:00',fridayClosed:false,stats:{patients:3200,rating:4.9,reviewsCount:247,yearsInBusiness:12},
    doctors:[
      {id:'d1',name:'Dr. Julien Martin',title:'DDS, PhD',specialty:'Implantology & Oral Surgery',bio:'Dr. Martin brings 15+ years of expertise in advanced implantology and oral surgery. Trained at Paris Descartes University and the Zurich Center for Dental Medicine.',photo:I.dm1,credentials:['DDS Paris Descartes','PhD Oral Biology','ITI Fellow'],languages:['French','English','Spanish'],yearsExp:15},
      {id:'d2',name:'Dr. Sophie Leblanc',title:'DDS, MSc Orthodontics',specialty:'Orthodontics & Clear Aligners',bio:'Dr. Leblanc specialises in Invisalign and lingual braces for adults and teens. Her gentle, detail-oriented style puts anxious patients at ease.',photo:I.df1,credentials:['DDS Strasbourg','MSc Orthodontics London','Invisalign Platinum Provider'],languages:['French','English'],yearsExp:10},
      {id:'d3',name:'Dr. Antoine Dubois',title:'DDS, Cosmetic Dentistry',specialty:'Cosmetic & Preventive Dentistry',bio:'Dr. Dubois is passionate about smile design. He combines artistry with the latest porcelain veneer and whitening techniques to create natural-looking transformations.',photo:I.dm2,credentials:['DDS Lyon','AAID Member','AACD Accredited'],languages:['French','English','Italian'],yearsExp:8},
    ],
    services:SVC,
    reviews:[
      {id:'r1',author:'Marie C.',rating:5,text:"Absolutely the best dental experience I've ever had. Dr. Martin explained everything clearly and the implant procedure was completely painless. The clinic is stunning — like a luxury spa.",date:'2025-04-02',source:'Google'},
      {id:'r2',author:'Thomas B.',rating:5,text:"Dr. Leblanc transformed my smile with Invisalign in just 14 months. The team was supportive throughout. I can't stop smiling now!",date:'2025-03-18',source:'Google'},
      {id:'r3',author:'Isabelle M.',rating:5,text:'I was terrified of dentists until I found Dently Clinic. The whole team made me feel so comfortable. My whitening results are incredible — 8 shades lighter!',date:'2025-03-05',source:'Google'},
      {id:'r4',author:'François P.',rating:5,text:'Professional, efficient and genuinely caring. I had a root canal and felt zero pain. The same-day crown technology saved me so much time.',date:'2025-02-20',source:'Google'},
      {id:'r5',author:'Claire R.',rating:5,text:"Brought my 4-year-old for her first check-up and she loved it! The pediatric team are brilliant with kids. We've found our family dentist for life.",date:'2025-02-08',source:'Facebook'},
      {id:'r6',author:'Nicolas L.',rating:4,text:"Great team and beautiful results. The only thing I'd improve is the waiting area — can get busy at peak times. But quality of care is top-notch.",date:'2025-01-25',source:'Google'},
    ],
    gallery:GAL,faqs:FAQ_LIST,blogPosts:BLOG },
  { id:'smilecare-london',name:'SmileCare London',tagline:'Where every smile tells a story',address:'42 Harley Street, London W1G 8PR, UK',phone:'+44 20 7946 0832',email:'hello@smilecare-london.co.uk',whatsapp:'447946083200',currency:'GBP',googleMapsUrl:'https://maps.google.com/?q=42+Harley+Street+London',googleMapsEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.9!2d-0.1484!3d51.5192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761ad57f55af61%3A0x3c7ed3e6a00049e9!2sHarley+St+London!5e0!3m2!1sen!2suk!4v1',facebookUrl:'https://facebook.com',instagramUrl:'https://instagram.com',lat:51.5192,lng:-0.1484,hours:'Mon–Fri: 8:30–18:30, Sat: 9:00–14:00',fridayClosed:false,stats:{patients:5800,rating:4.8,reviewsCount:512,yearsInBusiness:18},
    doctors:[
      {id:'d1',name:'Dr. James Thornton',title:'BDS, MFDS RCS',specialty:'Restorative Dentistry',bio:"Dr. Thornton is a Fellow of the Royal College of Surgeons with 18 years of experience in complex restorative and implant dentistry. He lectures internationally and is widely recognised as one of London's leading dental specialists.",photo:I.dm2,credentials:["BDS King's College London",'MFDS Royal College of Surgeons','MSc Implantology'],languages:['English','French'],yearsExp:18},
      {id:'d2',name:'Dr. Priya Sharma',title:'BDS, MClinDent',specialty:'Cosmetic & Aesthetic Dentistry',bio:'Dr. Sharma is renowned for her artistic approach to smile design. Specialising in composite bonding, porcelain veneers and teeth whitening, she has transformed thousands of smiles across London.',photo:I.df2,credentials:['BDS UCL','MClinDent Prosthodontics','BACD Member'],languages:['English','Hindi','Gujarati'],yearsExp:12},
      {id:'d3',name:'Dr. Emma Walsh',title:'BDS, MSc Orthodontics',specialty:'Orthodontics & Invisalign',bio:'Dr. Walsh is a specialist orthodontist who trained at the prestigious Eastman Dental Institute. She provides tailored treatment for both children and adults.',photo:I.df3,credentials:['BDS Dublin','MSc Orthodontics Eastman','Invisalign Diamond Provider'],languages:['English','Irish'],yearsExp:9},
    ],
    services:SVC.map(s=>({...s,price:s.price.replace('€','£')})),
    reviews:[
      {id:'r1',author:'Alexandra W.',rating:5,text:'World-class dental care on Harley Street. Dr. Thornton rebuilt my entire smile after an accident and the results are breathtaking. I feel like a new person.',date:'2025-04-05',source:'Google'},
      {id:'r2',author:'Oliver T.',rating:5,text:"Dr. Sharma is an absolute artist. My composite bonding looks completely natural — my friends can't believe it's dental work. Highly recommend SmileCare.",date:'2025-03-20',source:'Google'},
      {id:'r3',author:'Sarah K.',rating:5,text:"Finally found a dentist I actually look forward to visiting! The whole team is warm, professional and genuinely invested in your results. 10/10.",date:'2025-03-10',source:'Google'},
      {id:'r4',author:'Marcus J.',rating:5,text:"Had Invisalign with Dr. Walsh and finished 2 months ahead of schedule. The app check-ins made it so convenient. Best investment I've ever made.",date:'2025-02-25',source:'Google'},
      {id:'r5',author:'Charlotte B.',rating:4,text:"Excellent quality of care. Waiting times can be a bit long but that's because everyone wants to see these particular dentists. Worth every minute.",date:'2025-02-12',source:'Google'},
      {id:'r6',author:'David H.',rating:5,text:'Emergency appointment on a Saturday — seen within 2 hours, tooth saved, pain gone. This is what exceptional dental care looks like.',date:'2025-01-30',source:'Facebook'},
    ],
    gallery:GAL,faqs:FAQ_LIST,blogPosts:BLOG },
  { id:'noor-algiers',name:'عيادة النور للأسنان',tagline:'ابتسامتك هي فخرنا',address:'شارع ديدوش مراد، الجزائر العاصمة 16000، الجزائر',phone:'+213 21 74 25 63',email:'contact@clinique-noor.dz',whatsapp:'213668867304',currency:'DZD',googleMapsUrl:'https://maps.google.com/?q=Rue+Didouche+Mourad+Alger',googleMapsEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.1!2d3.0542!3d36.7538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fb3349572fac5%3A0x4!2sAlgiers!5e0!3m2!1sen!2sdz!4v1',facebookUrl:'https://web.facebook.com/DADentalCLINIC',instagramUrl:'https://instagram.com',lat:36.7538,lng:3.0542,hours:'السبت–الخميس: 8:00–17:00',fridayClosed:true,stats:{patients:2100,rating:4.9,reviewsCount:89,yearsInBusiness:8},
    doctors:[
      {id:'d1',name:'د. كريم بوعلي',title:'دكتوراه في طب الأسنان',specialty:'زراعة الأسنان وجراحة الفم',bio:'د. بوعلي حاصل على شهادة الدكتوراه من جامعة الجزائر مع تخصص في زراعة الأسنان من باريس. يتمتع بأكثر من 12 عاماً من الخبرة.',photo:I.dm1,credentials:['دكتوراه جامعة الجزائر','تخصص زراعة الأسنان باريس','عضو SOP'],languages:['العربية','الفرنسية','الإنجليزية'],yearsExp:12},
      {id:'d2',name:'د. سارة مزياني',title:'دكتوراه، تقويم الأسنان',specialty:'تقويم الأسنان وتجميلها',bio:'د. مزياني متخصصة في تقويم الأسنان للبالغين والأطفال. أسلوبها الهادئ والودود يجعل المرضى القلقين يشعرون بالراحة التامة.',photo:I.df1,credentials:['دكتوراه وهران','ماجستير تقويم الأسنان','مزود Invisalign معتمد'],languages:['العربية','الفرنسية'],yearsExp:9},
      {id:'d3',name:'د. أمين حداد',title:'دكتوراه، طب أسنان الأطفال',specialty:'طب أسنان الأطفال',bio:'د. حداد متخصص في رعاية الأسنان للأطفال. يؤمن بأن التجربة الإيجابية الأولى تبني عادات صحية مدى الحياة.',photo:I.dm2,credentials:['دكتوراه الجزائر','ماجستير طب أسنان الأطفال'],languages:['العربية','الفرنسية','الإنجليزية'],yearsExp:7},
    ],
    services:SVC.map(s=>({...s,price:s.price.replace('From €','')+' DA'})),
    reviews:[
      {id:'r1',author:'ناصيرة ب.',rating:5,text:'تجربة رائعة ومميزة. الدكتور بوعلي وفريقه محترفون للغاية ومهتمون براحة المريض. أنصح بشدة لكل من يبحث عن رعاية أسنان متميزة.',date:'2025-03-28',source:'Google'},
      {id:'r2',author:'أحمد م.',rating:5,text:'كانت التجربة رائعة والعلاج ممتاز. الفريق مرحب والمكان نظيف وعصري. أنا راضٍ جداً عن نتيجة علاجي.',date:'2025-03-10',source:'Google'},
      {id:'r3',author:'فاطمة ز.',rating:5,text:'شكراً جزيلاً على الرعاية الاستثنائية والمهنية العالية. الدكتورة مزياني أخذت الوقت لتشرح كل خطوة. نتائج ممتازة!',date:'2025-02-22',source:'Google'},
      {id:'r4',author:'محمد ع.',rating:5,text:'جلت على عدة عيادات قبل هذه وهي الأفضل بدون منازع. تقنيات حديثة وطاقم طبي متميز.',date:'2025-02-05',source:'Google'},
      {id:'r5',author:'ليلى ح.',rating:5,text:'أحضرت طفلتي (5 سنوات) وكانت التجربة ممتازة. الدكتور حداد رائع مع الأطفال. ابنتي لم تخف ولم تبك!',date:'2025-01-18',source:'Facebook'},
      {id:'r6',author:'خالد ر.',rating:4,text:'خدمة ممتازة وأطباء محترفون. أحياناً يكون الانتظار طويلاً بسبب الإقبال الكبير لكن جودة العلاج تستحق.',date:'2025-01-05',source:'Google'},
    ],
    gallery:GAL,faqs:FAQ_LIST,blogPosts:BLOG },
  { id:'bright-toronto',name:'Bright Dental Studio',tagline:'Brighter smiles, healthier lives',address:'220 Bay Street, Suite 1200, Toronto, ON M5J 2W4, Canada',phone:'+1 416 555 0198',email:'hello@bright-dental.ca',whatsapp:'14165550198',currency:'CAD',googleMapsUrl:'https://maps.google.com/?q=220+Bay+Street+Toronto',googleMapsEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2887.0!2d-79.3803!3d43.6474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b34d2d28cbc91%3A0x3!2sToronto!5e0!3m2!1sen!2sca!4v1',facebookUrl:'https://facebook.com',instagramUrl:'https://instagram.com',lat:43.6474,lng:-79.3803,hours:'Mon–Fri: 8:00–18:00, Sat: 9:00–15:00',fridayClosed:false,stats:{patients:4200,rating:4.9,reviewsCount:378,yearsInBusiness:14},
    doctors:[
      {id:'d1',name:'Dr. Michael Chen',title:'DDS, FRCD(C)',specialty:'Periodontics & Implants',bio:'Dr. Chen is a certified specialist in periodontics and implant dentistry, completing his residency at the University of Toronto. He brings a meticulous, science-driven approach to every case.',photo:I.dm1,credentials:['DDS University of Toronto','FRCD(C) Periodontics','AO Fellow'],languages:['English','Mandarin','Cantonese'],yearsExp:14},
      {id:'d2',name:'Dr. Aisha Patel',title:'DDS, MSc',specialty:'Cosmetic & Family Dentistry',bio:'Dr. Patel is passionate about helping patients of all ages achieve healthy, beautiful smiles. Her warm chairside manner has made her one of the most sought-after dentists in downtown Toronto.',photo:I.df2,credentials:['DDS McGill University','MSc Biomaterials','AACD Member'],languages:['English','Hindi','French'],yearsExp:11},
      {id:'d3',name:'Dr. Lucas Tremblay',title:'DMD, Orthodontics',specialty:'Orthodontics & Pediatric Care',bio:'Dr. Tremblay completed his orthodontics residency at McGill. Bilingual in English and French, he provides comprehensive orthodontic care for children, teens and adults.',photo:I.dm2,credentials:['DMD Université de Montréal','Orthodontics Residency McGill','AAO Member'],languages:['English','French'],yearsExp:8},
    ],
    services:SVC.map(s=>({...s,price:s.price.replace('€','CA$')})),
    reviews:[
      {id:'r1',author:'Jennifer L.',rating:5,text:"Found Bright Dental after moving to Toronto and I couldn't be happier. Dr. Patel is so thorough and genuinely cares about your dental health. The office is gorgeous.",date:'2025-04-08',source:'Google'},
      {id:'r2',author:'Kevin M.',rating:5,text:'Dr. Chen performed my implant surgery and the result is flawless. He took over an hour to explain the procedure and risks before we began. That level of care is rare.',date:'2025-03-22',source:'Google'},
      {id:'r3',author:'Sophie T.',rating:5,text:'Dr. Tremblay has been treating my kids for 3 years now. They actually get excited to go to the dentist, which says everything about how wonderful he is with children.',date:'2025-03-08',source:'Google'},
      {id:'r4',author:'Raj K.',rating:5,text:"Switched to Bright Dental after a bad experience elsewhere. Night and day difference. Professional, painless and the technology here is amazing — they have a 3D scanner!",date:'2025-02-18',source:'Google'},
      {id:'r5',author:'Amanda F.',rating:5,text:"My veneers look absolutely stunning. Dr. Patel spent so much time getting the shade and shape just right. I've had so many compliments. Worth every penny.",date:'2025-02-03',source:'Facebook'},
      {id:'r6',author:'Patrick O.',rating:4,text:"Very high quality care from an excellent team. Parking nearby is expensive (it's downtown) but they validate for 2 hours which helps. Dentistry itself is top notch.",date:'2025-01-20',source:'Google'},
    ],
    gallery:GAL,faqs:FAQ_LIST,blogPosts:BLOG },
];
export function getClinic(id: string): ClinicProfile {
  return clinics.find(c => c.id === id) ?? clinics[0];
}
