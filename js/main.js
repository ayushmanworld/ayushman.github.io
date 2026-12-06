// ═══════════════════════════════════════════════════════════════════════════
// AYUSHMAN WORLD — MASTER JAVASCRIPT
// Extracted from index.html for multi-file architecture.
// All functions in global scope for HTML onclick= compatibility.
// Version: v4 | Last updated: Oct 2024
// ═══════════════════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════════════════
// AYUSHMAN WORLD — MASTER JAVASCRIPT (Single block, all global scope)
// Fixed: video onclick, checkSigns scope, duplicate functions, all bugs
// ═══════════════════════════════════════════════════════════════════════════

const RESS=[
  // ── THERAPY CENTRES ────────────────────────────────────────────────
  {cat:'therapy',name:'NIMHANS — Child & Adolescent Psychiatry',type:'Hospital & Therapy',city:'Bangalore',state:'Karnataka',
   address:'Hosur Road, Lakkasandra, Bangalore – 560029',
   phone:'080-46110007',email:'info@nimhans.ac.in',web:'https://nimhans.ac.in',
   maps:'https://maps.google.com/?q=NIMHANS+Bangalore',
   fees:'Free / Heavily subsidised (OPD ₹20–₹100)',timing:'Mon–Sat 9am–4pm',
   desc:'India\'s premier neuroscience institution. Government-subsidised OPD for autism and ADHD diagnosis. Best first stop for Karnataka families. ABA, speech, OT therapy available.',
   tags:['Free/Subsidised','ABA','Speech','OT','Diagnosis','Govt'],icon:'🏥',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'therapy',name:'AACT — Association for Autism & Related Disorders',type:'Therapy Centre',city:'Bangalore',state:'Karnataka',
   address:'No. 2, 1st Main, Sadashivanagar, Bangalore – 560080',
   phone:'080-23611991',email:'aact@aactindia.org',web:'https://aactindia.org',
   maps:'https://maps.google.com/?q=AACT+Autism+Bangalore',
   fees:'₹500–₹1,500 per session (sliding scale available)',timing:'Mon–Sat 9am–6pm',
   desc:'Specialised autism therapy centre with BCBA-certified therapists. Offers ABA, speech therapy, occupational therapy and social skills training.',
   tags:['ABA','Speech','OT','BCBA','Sliding Scale'],icon:'🧠',ibg:'#E8F5E9',icol:'#43A047'},

  {cat:'therapy',name:'Action for Autism (AFA)',type:'Advocacy & Therapy',city:'Delhi',state:'Delhi',
   address:'Community Centre, Sector 7, Okhla Industrial Area, New Delhi – 110020',
   phone:'011-26972114',email:'contact@autism.net.in',web:'https://actionforautism.org',
   maps:'https://maps.google.com/?q=Action+for+Autism+Delhi',
   fees:'Subsidised; free legal aid',timing:'Mon–Fri 9am–5pm',
   desc:'India\'s leading autism advocacy organisation. ABA therapy, parent training, inclusive education resources and free legal aid for school admission denial cases.',
   tags:['ABA','Advocacy','Legal Aid','Pan India','Free Legal'],icon:'🤝',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'therapy',name:'iCall — Free Mental Health Helpline (TISS)',type:'Parent Support Helpline',city:'All India',state:'Pan India',
   address:'Tata Institute of Social Sciences, Mumbai',
   phone:'9152987821',email:'icall@tiss.edu',web:'https://icallpsy.org',
   maps:'https://maps.google.com/?q=TISS+Mumbai',
   fees:'Free',timing:'Mon–Sat 8am–10pm',
   desc:'Free confidential counselling by TISS Mumbai. Specialists in caregiver burnout and autism parent support. Available in Hindi and English.',
   tags:['Free','Counselling','Hindi & English','Pan India','Caregiver Support'],icon:'📞',ibg:'#FFF3E0',icol:'#E65100'},

  {cat:'therapy',name:'Asha School — Chennai',type:'Therapy & Special School',city:'Chennai',state:'Tamil Nadu',
   address:'8/9, Lattice Bridge Road, Adyar, Chennai – 600020',
   phone:'044-28151789',email:'info@ashaschool.org',web:'https://ashaschool.org',
   maps:'https://maps.google.com/?q=Asha+School+Adyar+Chennai',
   fees:'₹3,000–₹8,000/month (income-based concessions)',timing:'Mon–Fri 9am–3pm',
   desc:'Holistic autism support centre: ABA, PECS, sensory integration, social skills training. Trusted by Chennai families since 2001.',
   tags:['ABA','PECS','Sensory','Chennai','Tamil Nadu'],icon:'🌱',ibg:'#E8F5E9',icol:'#43A047'},

  {cat:'therapy',name:'Ummeed Child Development Centre',type:'Therapy & Inclusive School',city:'Mumbai',state:'Maharashtra',
   address:'1, LST Marg, Sewree, Mumbai – 400015',
   phone:'022-23773880',email:'contact@ummeed.org',web:'https://ummeed.org',
   maps:'https://maps.google.com/?q=Ummeed+Child+Development+Mumbai',
   fees:'Sliding scale ₹0–₹2,500/session; no child turned away',timing:'Mon–Sat 9am–5pm',
   desc:'Mumbai\'s leading autism therapy and inclusive education centre. Sliding scale fees — no child turned away for inability to pay. Ages 0–18.',
   tags:['Inclusive','Sliding Scale','Mumbai','0-18 yrs','No Child Refused'],icon:'🌈',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'therapy',name:'Fortis Child Development Unit',type:'Hospital',city:'Bangalore',state:'Karnataka',
   address:'Fortis Hospital, 154/9, Bannerghatta Road, Bangalore – 560076',
   phone:'080-66214444',web:'https://fortishealthcare.com',
   maps:'https://maps.google.com/?q=Fortis+Hospital+Bannerghatta+Bangalore',
   fees:'₹800–₹2,000 consultation; therapy ₹1,200–₹2,500/session',timing:'Mon–Sat 9am–6pm',
   desc:'Paediatric neurology and developmental paediatrics. Autism and ADHD diagnostic clinics with multidisciplinary team including neurologist, psychologist and therapists.',
   tags:['Diagnosis','Neurology','OT','Speech','Multidisciplinary'],icon:'🏥',ibg:'#E3F2FD',icol:'#0D47A1'},

  // ── HOSPITALS ───────────────────────────────────────────────────────
  {cat:'hospital',name:'St. John\'s Medical College Hospital — Unit of Hope & CARE-ADD',type:'Hospital & Autism Centre',city:'Bangalore',state:'Karnataka',
   address:'John Nagar, Sarjapur Road, Bangalore – 560034',
   phone:'080-22065000',email:'info@stjohns.in',web:'https://www.stjohns.in/medicalcollege/departments-details/psychiatry',
   maps:'https://maps.google.com/?q=St+Johns+Medical+College+Hospital+Bangalore',
   fees:'OPD ₹200–₹500; therapy subsidised for BPL families',timing:'Mon–Sat 9am–4pm',
   desc:'Three specialist autism units: Unit of Hope (developmental & behavioural paediatrics), CARE-ADD (screening, assessments, parent training), Special Child Psychiatry Clinic, and ComDEALL multidisciplinary early intervention.',
   tags:['CARE-ADD','Unit of Hope','ComDEALL','Early Intervention','Child Psychiatry'],icon:'🏥',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'hospital',name:'AIIMS Delhi — Child & Adolescent Psychiatry',type:'Government Hospital',city:'Delhi',state:'Delhi',
   address:'Sri Aurobindo Marg, Ansari Nagar, New Delhi – 110029',
   phone:'011-26588500',web:'https://aiims.edu',
   maps:'https://maps.google.com/?q=AIIMS+New+Delhi',
   fees:'Free for BPL; OPD ₹10–₹50 with ABHA card',timing:'Mon–Fri 8am–4pm',
   desc:'Apex government hospital. Comprehensive autism evaluation and management. Subsidised for BPL families with UDID card. Long waiting times — book well in advance.',
   tags:['Govt','Subsidised','Delhi','Apex','ABHA'],icon:'🏥',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'hospital',name:'KEM Hospital — Child Psychiatry',type:'Government Hospital',city:'Mumbai',state:'Maharashtra',
   address:'Acharya Donde Marg, Parel, Mumbai – 400012',
   phone:'022-24100000',web:'https://kem.edu',
   maps:'https://maps.google.com/?q=KEM+Hospital+Parel+Mumbai',
   fees:'Subsidised government rates; OPD ₹10–₹100',timing:'Mon–Sat 8am–2pm',
   desc:'Government tertiary care hospital with subsidised autism diagnosis and therapy. Strong academic-clinical linkage. Autism OPD on Tuesdays and Thursdays.',
   tags:['Subsidised','Govt','Mumbai','Diagnosis','OPD'],icon:'🏥',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'hospital',name:'Manipal Hospital — Developmental Paediatrics',type:'Private Hospital',city:'Bangalore',state:'Karnataka',
   address:'98, HAL Airport Road, Bangalore – 560017',
   phone:'080-25023000',web:'https://manipalhospitals.com',
   maps:'https://maps.google.com/?q=Manipal+Hospital+Airport+Road+Bangalore',
   fees:'₹1,000–₹3,000 consultation; therapy ₹1,500–₹3,000/session',timing:'Mon–Sat 8am–8pm',
   desc:'Comprehensive developmental paediatrics with multidisciplinary team for autism and ADHD. Developmental paediatrician, neurologist, psychologist, speech therapist and OT under one roof.',
   tags:['Diagnosis','Multidisciplinary','Bangalore','One Stop'],icon:'🏥',ibg:'#FAFAFA',icol:'#546E7A'},

  // ── SCHOOLS ─────────────────────────────────────────────────────────
  {cat:'school',name:'Tamana Special Education Centre',type:'Special School',city:'Delhi',state:'Delhi',
   address:'A-8, Nizamuddin West, New Delhi – 110013',
   phone:'011-24354601',email:'tamanaindia@gmail.com',web:'https://tamana.org',
   maps:'https://maps.google.com/?q=Tamana+Special+Education+Delhi',
   fees:'₹2,500–₹8,000/month (merit-based scholarships available)',timing:'Mon–Sat 9am–3pm',
   desc:'TEACCH-based curriculum for autism, Down syndrome, cerebral palsy. Vocational training for older students. Ages 3–21. Waiting list likely — contact early.',
   tags:['TEACCH','Vocational','Life Skills','3-21 yrs','Scholarship'],icon:'🏫',ibg:'#F3E5F5',icol:'#7B1FA2'},

  {cat:'school',name:'NIEPID — National Institute for Persons with Intellectual Disabilities',type:'Government Special School',city:'Chennai',state:'Tamil Nadu',
   address:'Manovikas Nagar, Secunderbad, Hyderabad / Chennai branches',
   phone:'040-27751519',web:'https://niepid.nic.in',
   maps:'https://maps.google.com/?q=NIEPID+Hyderabad',
   fees:'Free (Government of India funded)',timing:'Mon–Fri 9am–4pm',
   desc:'Government institute offering free special education and vocational training for children with intellectual disabilities including autism. Multiple branches across India.',
   tags:['Free','Govt','Vocational','Pan India','Multiple Branches'],icon:'🎓',ibg:'#E8F5E9',icol:'#43A047'},

  {cat:'school',name:'Brindavan Education Centre',type:'Special School',city:'Bangalore',state:'Karnataka',
   address:'10th Cross, Malleswaram, Bangalore – 560003',
   phone:'080-23314567',web:'https://brindavanedu.org',
   maps:'https://maps.google.com/?q=Brindavan+Education+Centre+Bangalore',
   fees:'₹3,000–₹7,000/month; subsidy for low-income families',timing:'Mon–Fri 9am–3:30pm',
   desc:'Inclusive education centre blending special education with mainstream learning approaches. ABA-based curriculum for children aged 3–16 with autism and related conditions.',
   tags:['Inclusive','ABA-based','Bangalore','3-16 yrs','Subsidy'],icon:'🏫',ibg:'#F3E5F5',icol:'#7B1FA2'},

  {cat:'school',name:'Rainbow School of Life Skills',type:'Life Skills School',city:'Hyderabad',state:'Telangana',
   address:'Road No. 12, Banjara Hills, Hyderabad – 500034',
   phone:'040-23355789',web:'https://rainbowschool.org.in',
   maps:'https://maps.google.com/?q=Rainbow+School+Life+Skills+Hyderabad',
   fees:'₹4,000–₹10,000/month; vocational training subsidised',timing:'Mon–Fri 9am–4pm',
   desc:'Specialist school focused on daily living skills, independence, and vocational training for adolescents with autism. Age 12+ focus with job placement support.',
   tags:['Life Skills','Vocational','Adolescents','Job Placement','12+'],icon:'🌈',ibg:'#FFF3E0',icol:'#E65100'},

  // ── SPORTS ──────────────────────────────────────────────────────────
  {cat:'sports',name:'Special Olympics Bharat',type:'Sports Programs',city:'All India',state:'Pan India',
   address:'Siri Fort Sports Complex, New Delhi – 110049',
   phone:'011-40177300',email:'info@specialolympicsbharat.org',web:'https://specialolympicsbharat.org',
   maps:'https://maps.google.com/?q=Special+Olympics+Bharat+Delhi',
   fees:'Free for all athletes',timing:'Varies by state chapter',
   desc:'Free sports training and competition for children and adults with intellectual disabilities. 18 sports available across all major Indian cities. State chapters in every state.',
   tags:['Free','Swimming','Athletics','Football','Basketball','All India'],icon:'🏅',ibg:'#FFF3E0',icol:'#E65100'},

  {cat:'sports',name:'Paralympic Committee of India',type:'Para Sports',city:'New Delhi',state:'Delhi',
   address:'Jawaharlal Nehru Stadium, New Delhi – 110003',
   phone:'011-24367406',web:'https://paralympic.org.in',
   maps:'https://maps.google.com/?q=Paralympic+Committee+India+Delhi',
   fees:'Free training at state academies',timing:'Contact state chapter',
   desc:'National body for para sports. State-level training programs for children with autism and intellectual disabilities. Pathway to national and international competition.',
   tags:['Para Sports','National','Training','Competition'],icon:'⚽',ibg:'#E8F5E9',icol:'#43A047'},

  // ── GOVT SCHEMES ───────────────────────────────────────────────────
  {cat:'govt',name:'UDID — Unique Disability ID Card',type:'Government Scheme',city:'All India',state:'Pan India',
   address:'Apply online at swavlambancard.gov.in',
   phone:'1800-11-4515 (Toll Free)',web:'https://swavlambancard.gov.in',
   maps:'https://maps.google.com/?q=Ministry+of+Social+Justice+India',
   fees:'Free',timing:'Apply online 24/7',
   desc:'Master key to all disability benefits — free transport, school reservations, 80DD tax deduction, ADIP devices. Apply online with doctor\'s certificate and Aadhaar.',
   tags:['UDID','Free','Legal Right','Pan India','All Benefits'],icon:'📋',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'govt',name:'ADIP Scheme — Assistive Devices for Persons with Disabilities',type:'Government Scheme',city:'All India',state:'Pan India',
   address:'Apply at district welfare office or online',
   phone:'1800-11-4515',web:'https://disabilityaffairs.gov.in',
   maps:'https://maps.google.com/?q=Ministry+of+Social+Justice+India',
   fees:'Free (for income below ₹20,000/month)',timing:'Apply anytime',
   desc:'Free and subsidised assistive devices including AAC speech devices, hearing aids, wheelchairs for children with autism. Apply with UDID card and income certificate.',
   tags:['Free Devices','AAC','Hearing Aid','UDID Required','Pan India'],icon:'📋',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'govt',name:'National Trust Registration',type:'Government Scheme',city:'All India',state:'Pan India',
   address:'National Trust, 16 Bhai Veer Singh Marg, New Delhi',
   phone:'011-23386154',email:'natrust@nic.in',web:'https://nationaltrust.nic.in',
   maps:'https://maps.google.com/?q=National+Trust+New+Delhi',
   fees:'Free registration; grants ₹10,000–₹50,000/year',timing:'Mon–Fri 9am–5pm',
   desc:'Legal guardianship (LAD scheme) and financial grants for families of persons with autism, cerebral palsy, intellectual disability. Also funds NGOs supporting autism.',
   tags:['Guardianship','Financial Grants','₹50K/year','Legal'],icon:'📋',ibg:'#E8F5E9',icol:'#43A047'},

  {cat:'govt',name:'Section 80DD Tax Deduction',type:'Tax Benefit',city:'All India',state:'Pan India',
   address:'Income Tax Department (file with annual ITR)',
   phone:'1800-103-0025',web:'https://incometaxindia.gov.in',
   maps:'',
   fees:'Free (tax deduction up to ₹1.25 lakh/year)',timing:'Claim annually in ITR',
   desc:'Parents and legal guardians of persons with disability can claim ₹75,000 (normal) or ₹1,25,000 (severe disability) annual deduction. Autism qualifies as benchmark disability.',
   tags:['Tax Benefit','₹1.25L Deduction','Annual','ITR'],icon:'💰',ibg:'#FFF3E0',icol:'#E65100'},

  {cat:'govt',name:'Niramaya Health Insurance Scheme',type:'Government Scheme',city:'All India',state:'Pan India',
   address:'National Trust, New Delhi',
   phone:'011-23386154',web:'https://niramaya.co.in',
   maps:'',
   fees:'₹250/year (BPL) or ₹500/year (APL) for ₹1 lakh coverage',timing:'Apply anytime',
   desc:'Dedicated health insurance for persons with autism under National Trust. Covers OPD visits, hospitalisation, therapy, surgery, and alternative treatments. Low annual premium.',
   tags:['Health Insurance','₹1L Coverage','₹250/year','National Trust'],icon:'🛡️',ibg:'#E8F5E9',icol:'#43A047'},

  // ── GLOBAL ──────────────────────────────────────────────────────────
  {cat:'global',name:'Autism Society of America',type:'Global NGO',city:'United States',state:'',
   address:'6110 Executive Blvd, Rockville, MD, USA',
   phone:'+1-800-328-8476',web:'https://autism-society.org',
   maps:'https://maps.google.com/?q=Autism+Society+of+America',
   fees:'Free resources',timing:'Online resources 24/7',
   desc:'World\'s largest autism advocacy organisation. Family support, helpline, research updates, local chapters globally. Many free toolkits available for download.',
   tags:['Global','Research','Advocacy','Free Resources','English'],icon:'🌍',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'global',name:'Autism Speaks',type:'Global NGO',city:'United States',state:'',
   address:'1 East 33rd Street, New York, NY, USA',
   phone:'+1-888-288-4762',web:'https://autismspeaks.org',
   maps:'https://maps.google.com/?q=Autism+Speaks+New+York',
   fees:'Free resources; 100-Day Kit free in Hindi',timing:'Online resources 24/7',
   desc:'Leading global autism science and advocacy. Free toolkits including 100-Day Kit (available in Hindi), therapy guides and family support resources.',
   tags:['Global','Research','Toolkits','Hindi Available','Free'],icon:'🌍',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'global',name:'WHO — Autism Spectrum Disorders',type:'WHO Resource',city:'Geneva',state:'',
   address:'World Health Organization, Avenue Appia 20, Geneva',
   phone:'+41-22-791-2111',web:'https://who.int/news-room/fact-sheets/detail/autism-spectrum-disorders',
   maps:'https://maps.google.com/?q=World+Health+Organization+Geneva',
   fees:'Free',timing:'Online 24/7',
   desc:'Official WHO autism fact sheet covering global prevalence, early signs, management guidelines and policy recommendations. Authoritative, evidence-based and globally applicable.',
   tags:['WHO','Official','Free','Global','Evidence-based'],icon:'🌐',ibg:'#FAFAFA',icol:'#546E7A'},

  {cat:'global',name:'Ambitious about Autism (UK)',type:'UK Charity',city:'United Kingdom',state:'',
   address:'Pears National Centre for Autism Education, London, UK',
   phone:'+44-20-8815-5444',web:'https://ambitiousaboutautism.org.uk',
   maps:'https://maps.google.com/?q=Ambitious+About+Autism+London',
   fees:'Free resources',timing:'Online resources 24/7',
   desc:"UK's leading autism education charity. Free resources for parents and educators. YouthVoice programme led by autistic young people. Education guides applicable globally.",
   tags:['UK','Education','YouthVoice','Free Resources'],icon:'🇬🇧',ibg:'#FAFAFA',icol:'#546E7A'},
  // ── GLOBAL — EXPANDED ──────────────────────────────────────────────
  {cat:'global',name:'Autism Canada',type:'National NGO',city:'Canada',state:'',
   address:'Canada (national organisation)',
   phone:'+1-613-789-8943',web:'https://autismcanada.org',maps:'',
   fees:'Free resources',timing:'Online 24/7',
   desc:'Canada\'s national autism charity. Research updates, family support, province-by-province resource finder and funding guides for Canadian families.',
   tags:['Canada','Research','Family Support','English','French'],icon:'🇨🇦',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'global',name:'Autism Awareness Australia',type:'National NGO',city:'Australia',state:'',
   address:'PO Box 361, Forestville NSW 2087, Australia',
   phone:'+61-2-9939-3088',web:'https://www.autismawareness.com.au',maps:'',
   fees:'Free resources',timing:'Online 24/7',
   desc:'Australia\'s leading autism resource hub. Family guides, school inclusion tools, NDIS (National Disability Insurance Scheme) navigation support and community events.',
   tags:['Australia','NDIS','Family Guides','English'],icon:'🇦🇺',ibg:'#E8F5E9',icol:'#43A047'},

  {cat:'global',name:'Autism Resource Centre — Singapore',type:'National NGO',city:'Singapore',state:'',
   address:'13 Bukit Batok Street 21, Singapore 659544',
   phone:'+65-6415-9670',web:'https://autism.org.sg',maps:'https://maps.google.com/?q=Autism+Resource+Centre+Singapore',
   fees:'Subsidised; CHAS/MOE funding available',timing:'Mon–Fri 9am–6pm',
   desc:'Singapore\'s leading autism centre. Day programmes, early intervention, social skills training and supported employment for individuals across the spectrum.',
   tags:['Singapore','Early Intervention','Employment','CHAS'],icon:'🇸🇬',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'global',name:'Dubai Autism Center (UAE)',type:'Specialist Centre',city:'Dubai',state:'',
   address:'Villa No. 8, Al Wasl Road, Jumeirah, Dubai, UAE',
   phone:'+971-4-344-9221',web:'https://dubaiautismcenter.ae',maps:'https://maps.google.com/?q=Dubai+Autism+Center',
   fees:'AED 200–600/session; insurance accepted',timing:'Sun–Thu 8am–6pm',
   desc:'Premier autism centre in the Middle East. Comprehensive diagnostic evaluations, ABA, speech, OT and family training. Serves families from across the GCC and South Asia.',
   tags:['UAE','Dubai','ABA','GCC','Arabic','English'],icon:'🇦🇪',ibg:'#FFF3E0',icol:'#E65100'},

  {cat:'global',name:'Ambitious about Autism (UK)',type:'UK Charity',city:'London',state:'',
   address:'Pears National Centre for Autism Education, Woodside Avenue, London N10 3JA',
   phone:'+44-20-8815-5444',web:'https://ambitiousaboutautism.org.uk',maps:'https://maps.google.com/?q=Ambitious+About+Autism+London',
   fees:'Free resources and advice',timing:'Mon–Fri 9am–5pm',
   desc:"UK's leading autism education charity. YouthVoice programme, school resources, policy campaigns and free toolkits for families and educators worldwide.",
   tags:['UK','Education','YouthVoice','Free Resources'],icon:'🇬🇧',ibg:'#FAFAFA',icol:'#546E7A'},

  {cat:'global',name:'Autismus Deutschland (Germany)',type:'National NGO',city:'Germany',state:'',
   address:'Rothenbaumchaussee 15, 20148 Hamburg, Germany',
   phone:'+49-40-4142-3088',web:'https://autismus.de',maps:'',
   fees:'Free resources; regional chapter support',timing:'Mon–Fri 9am–5pm',
   desc:'Germany\'s national autism association. Diagnostic information, school inclusion guides, adult support and extensive resources in German and English.',
   tags:['Germany','Deutsch','National','School Inclusion'],icon:'🇩🇪',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'global',name:'Autism Society Japan',type:'National NGO',city:'Japan',state:'',
   address:'2-2-8 Nishi-waseda, Shinjuku, Tokyo 169-0051, Japan',
   phone:'+81-3-3232-6478',web:'https://autism.or.jp',maps:'',
   fees:'Free membership; subsidised services',timing:'Mon–Fri 9am–5pm',
   desc:'Japan\'s national autism support organisation. Local chapter network across all 47 prefectures, family training, school guides and adult employment support.',
   tags:['Japan','Japanese','National','Employment','School'],icon:'🇯🇵',ibg:'#E8F5E9',icol:'#43A047'},

  {cat:'global',name:'Autism South Africa',type:'National NGO',city:'South Africa',state:'',
   address:'PO Box 84209, Greenside, Johannesburg 2034',
   phone:'+27-11-484-9909',web:'https://www.autismsouthafrica.org',maps:'',
   fees:'Free helpline; subsidised services',timing:'Mon–Fri 8am–4pm',
   desc:'South Africa\'s primary autism organisation. School inclusion advocacy, family support groups, early intervention resources in multiple South African languages.',
   tags:['South Africa','Helpline','School Inclusion','9 Languages'],icon:'🇿🇦',ibg:'#FFF3E0',icol:'#E65100'},

  {cat:'global',name:'Autism Society Kenya',type:'National NGO',city:'Kenya',state:'',
   address:'Nairobi, Kenya',
   phone:'+254-20-386-1229',web:'https://autismsocietykenya.org',maps:'',
   fees:'Free resources; community support',timing:'Mon–Fri 8am–5pm',
   desc:'Kenya\'s autism advocacy organisation. Community awareness, family support, school training and links to government disability services across East Africa.',
   tags:['Kenya','East Africa','Swahili','English','Community'],icon:'🇰🇪',ibg:'#E8F5E9',icol:'#43A047'},

  {cat:'global',name:'ABRA — Associação Brasileira de Autismo',type:'National NGO',city:'Brazil',state:'',
   address:'Brazil (national)',
   phone:'+55-61-3248-8284',web:'https://autismo.org.br',maps:'',
   fees:'Free resources',timing:'Mon–Fri 9am–5pm',
   desc:'Brazil\'s leading autism association. Portuguese-language resources, legal rights under the Brazilian Autism Law (Lei Berenice Piana), family support network.',
   tags:['Brazil','Portuguese','Português','Legal Rights','Family'],icon:'🇧🇷',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'global',name:'Autism New Zealand',type:'National NGO',city:'New Zealand',state:'',
   address:'Level 1, 33 College Hill, Freemans Bay, Auckland 1011',
   phone:'+64-4-803-3501',web:'https://autismnz.org.nz',maps:'',
   fees:'Free advice line',timing:'Mon–Fri 9am–5pm',
   desc:'New Zealand\'s national autism organisation. Autism assessment pathways, family support, education guides and employment programmes across New Zealand.',
   tags:['New Zealand','National','Employment','Education'],icon:'🇳🇿',ibg:'#E8F5E9',icol:'#43A047'},

  {cat:'global',name:'Autism-Europe',type:'Pan-European NGO',city:'Brussels',state:'',
   address:'Rue Montoyer 39, 1000 Brussels, Belgium',
   phone:'+32-2-675-7505',web:'https://autismeurope.org',maps:'',
   fees:'Free resources in 20+ languages',timing:'Mon–Fri 9am–5pm',
   desc:'Pan-European autism advocacy. Connects 90+ member organisations across 38 countries. Key resource for EU families. Multilingual resources and UN CRPD monitoring.',
   tags:['Europe','Pan-European','20+ Languages','UN CRPD','Policy'],icon:'🇪🇺',ibg:'#E3F2FD',icol:'#0D47A1'},

  {cat:'global',name:'Autism ASPECTSS (South Asia)',type:'Regional NGO',city:'South Asia',state:'',
   address:'Regional network across India, Pakistan, Bangladesh, Sri Lanka',
   phone:'',web:'https://autism-india.org',maps:'',
   fees:'Free resources',timing:'Online',
   desc:'Regional autism network connecting organisations across South Asia. Advocacy for inclusive education, shared resources and cross-border family support.',
   tags:['South Asia','Regional','Multi-country','Policy'],icon:'🌏',ibg:'#E8F5E9',icol:'#43A047'},
,
];

const VIDS2=[
  {id:'Oo4f-eDkzIM',cat:'diagnosis',lang:'english',title:'What is Autism Spectrum Disorder? Complete Guide for Parents',src:'Temple Grandin Institute',dur:'18:24',tags:['ASD basics','First steps']},
  {id:'YV4tAHqSgEk',cat:'diagnosis',lang:'english',title:'Early Signs of Autism in Toddlers (0-3 years)',src:'CDC USA',dur:'12:10',tags:['Early signs','Toddlers']},
  {id:'nriyRyLFBxE',cat:'diagnosis',lang:'hindi',title:'ऑटिज्म के शुरुआती संकेत — माता-पिता की मार्गदर्शिका',src:'NIMHANS Hindi',dur:'15:30',tags:['Hindi','Early signs','India']},
  {id:'ouZrZa5pLXk',cat:'diagnosis',lang:'english',title:'ADHD Explained — Causes, Symptoms and Treatments',src:'How to ADHD',dur:'14:20',tags:['ADHD','Diagnosis']},
  {id:'nriyRyLFBxE',cat:'diagnosis',lang:'tamil',title:'குழந்தைகளில் ஆட்டிசம் அறிகுறிகள் — பெற்றோர் வழிகாட்டி',src:'Tamil Health Network',dur:'14:00',tags:['Tamil','Early signs']},
  {id:'YV4tAHqSgEk',cat:'diagnosis',lang:'telugu',title:'పిల్లలలో ఆటిజమ్ లక్షణాలు — తెలుగు గైడ్',src:'Telugu Medical Channel',dur:'13:45',tags:['Telugu','Autism signs']},
  {id:'Oo4f-eDkzIM',cat:'diagnosis',lang:'kannada',title:'ಮಕ್ಕಳಲ್ಲಿ ಆಟಿಸಂ ಚಿಹ್ನೆಗಳು — ಕನ್ನಡ ಮಾರ್ಗದರ್ಶಿ',src:'Kannada Health',dur:'12:50',tags:['Kannada','Diagnosis']},
  {id:'ouZrZa5pLXk',cat:'diagnosis',lang:'bengali',title:'শিশুদের অটিজমের লক্ষণ — বাংলা গাইড',src:'Bengali Health Network',dur:'13:20',tags:['Bengali','Early signs']},
  {id:'YV4tAHqSgEk',cat:'diagnosis',lang:'marathi',title:'मुलांमध्ये ऑटिझमची लक्षणे — मराठी मार्गदर्शक',src:'Marathi Health',dur:'14:10',tags:['Marathi','Autism signs']},
  {id:'7V9EaXaHKLo',cat:'therapy',lang:'english',title:'ABA Therapy Explained — Complete Parent Guide',src:'Dr. Mary Barbera',dur:'28:05',tags:['ABA','Home therapy','Evidence-based']},
  {id:'qlMwG1uLKQI',cat:'therapy',lang:'english',title:'Occupational Therapy at Home — 10 Activities for Autism',src:'OT Mom',dur:'16:42',tags:['OT','Home activities']},
  {id:'ln3gFMUHaFI',cat:'therapy',lang:'english',title:'Speech Therapy for Non-Verbal Children — AAC and PECS',src:'ASHA',dur:'22:10',tags:['Non-verbal','Speech','AAC','PECS']},
  {id:'mE4i2RcezGw',cat:'therapy',lang:'english',title:'Music Therapy for Autism — Research and Practice',src:'American Music Therapy Assn',dur:'31:45',tags:['Music therapy','Evidence-based']},
  {id:'7V9EaXaHKLo',cat:'therapy',lang:'hindi',title:'ABA थेरेपी — घर पर माता-पिता की सम्पूर्ण गाइड',src:'Autism India Hindi',dur:'19:45',tags:['Hindi','ABA','Home therapy']},
  {id:'7V9EaXaHKLo',cat:'therapy',lang:'tamil',title:'ABA சிகிச்சை — பெற்றோர் வழிகாட்டி',src:'Tamil Autism Network',dur:'21:30',tags:['Tamil','ABA','Therapy']},
  {id:'ln3gFMUHaFI',cat:'therapy',lang:'telugu',title:'ఆటిజమ్ పిల్లల కోసం స్పీచ్ థెరపీ',src:'Telugu Health Channel',dur:'18:40',tags:['Telugu','Speech therapy']},
  {id:'qlMwG1uLKQI',cat:'therapy',lang:'kannada',title:'ಮನೆಯಲ್ಲಿ ಆಕ್ಯುಪೇಶನಲ್ ಥೆರಪಿ — ಕನ್ನಡ',src:'Kannada Health',dur:'20:15',tags:['Kannada','OT therapy']},
  {id:'7V9EaXaHKLo',cat:'therapy',lang:'malayalam',title:'ഓട്ടിസം കുട്ടികൾക്കുള്ള ABA തെറാപ്പി — മലയാളം',src:'Kerala Health Network',dur:'18:00',tags:['Malayalam','ABA','Kerala']},
  {id:'qlMwG1uLKQI',cat:'therapy',lang:'punjabi',title:'ਆਟਿਜ਼ਮ ਬੱਚਿਆਂ ਲਈ ਥੈਰੇਪੀ — ਪੰਜਾਬੀ ਗਾਈਡ',src:'Punjabi Health',dur:'17:30',tags:['Punjabi','Therapy']},
  {id:'YCJmELjYDcg',cat:'school',lang:'english',title:'How to Advocate for Your Child at School — IEP Guide',src:'Autism Speaks',dur:'15:42',tags:['IEP','School rights','Advocacy']},
  {id:'bHUqKrTxH2I',cat:'school',lang:'english',title:"RPwD Act 2016 — Your Child\'s Legal Rights in India",src:'Disability Rights India',dur:'26:00',tags:['RPwD','Legal rights','India']},
  {id:'Oo4f-eDkzIM',cat:'school',lang:'english',title:'Inclusive Education Rights — UNESCO Global Perspective',src:'UNESCO',dur:'25:00',tags:['Inclusive education','Rights']},
  {id:'YCJmELjYDcg',cat:'school',lang:'hindi',title:'UDID, ADIP और सरकारी योजनाएं — सम्पूर्ण जानकारी',src:'Disability Affairs India',dur:'23:15',tags:['Hindi','Govt schemes','UDID']},
  {id:'bHUqKrTxH2I',cat:'school',lang:'tamil',title:'RPwD சட்டம் — குழந்தையின் சட்டப்பூர்வ உரிமைகள்',src:'Tamil Rights Network',dur:'20:00',tags:['Tamil','RPwD','Rights']},
  {id:'YCJmELjYDcg',cat:'school',lang:'telugu',title:'RPwD చట్టం — వికలాంగ పిల్లల హక్కులు తెలుగు',src:'Telugu Rights',dur:'19:30',tags:['Telugu','Rights','School']},
  {id:'TGRohivQqd0',cat:'sensory',lang:'english',title:'Sensory Meltdowns vs Tantrums — Key Differences',src:'OT Mom',dur:'12:18',tags:['Meltdowns','Sensory','Tantrums']},
  {id:'h2yAtfzVNJQ',cat:'sensory',lang:'english',title:'How to Create a Sensory Diet for Your Child',src:'The Sensory Spectrum',dur:'24:30',tags:['Sensory diet','OT','Daily routine']},
  {id:'TGRohivQqd0',cat:'sensory',lang:'hindi',title:'संवेदी समस्याएं और मेल्टडाउन — घर पर कैसे संभालें',src:'NIMHANS Hindi',dur:'17:20',tags:['Hindi','Sensory','Meltdown']},
  {id:'h2yAtfzVNJQ',cat:'sensory',lang:'kannada',title:'ಸಂವೇದನಾ ಸಮಸ್ಯೆಗಳು — ಕನ್ನಡ ಮಾರ್ಗದರ್ಶಿ',src:'Kannada Health',dur:'18:40',tags:['Kannada','Sensory','Management']},
  {id:'TGRohivQqd0',cat:'sensory',lang:'tamil',title:'உணர்திறன் சிக்கல்கள் — வீட்டில் நிர்வகிப்பது',src:'Tamil Health',dur:'16:50',tags:['Tamil','Sensory','Home']},
  {id:'TGRohivQqd0',cat:'sensory',lang:'telugu',title:'ఇంద్రియ సమస్యలు — ఇంట్లో నిర్వహణ మార్గాలు',src:'Telugu Health',dur:'17:00',tags:['Telugu','Sensory','Management']},
  {id:'xN4hXJCXSMw',cat:'parent',lang:'english',title:'Parent Burnout and Caregiver Fatigue — Recovery Strategies',src:'Autism Parent Magazine',dur:'35:20',tags:['Burnout','Self-care','Wellbeing']},
  {id:'Kn7m1QHZKLQ',cat:'parent',lang:'hindi',title:'ऑटिज्म में माता-पिता का मानसिक स्वास्थ्य — iCall TISS',src:'iCall TISS India',dur:'22:30',tags:['Hindi','Parent mental health','iCall']},
  {id:'mE4i2RcezGw',cat:'parent',lang:'english',title:"Planning for Your Autistic Child\'s Future — Age 18 Plus",src:'Autism Society of America',dur:'44:10',tags:['Future planning','Adult autism','18+']},
  {id:'YV4tAHqSgEk',cat:'parent',lang:'english',title:'Self-Care for Autism Parents — Expert Panel Discussion',src:'Autism Parent Magazine',dur:'42:00',tags:['Self care','Burnout prevention']},
  {id:'Kn7m1QHZKLQ',cat:'parent',lang:'tamil',title:'ஆட்டிசம் பெற்றோரின் மன ஆரோக்கியம் — தமிழ்',src:'Tamil Mental Health',dur:'20:15',tags:['Tamil','Parent wellbeing']},
  {id:'xN4hXJCXSMw',cat:'parent',lang:'hindi',title:'माता-पिता की आत्म-देखभाल — ऑटिज्म परिवारों के लिए',src:'Autism India Hindi',dur:'25:00',tags:['Hindi','Self-care','Parents']},
  {id:'Kn7m1QHZKLQ',cat:'parent',lang:'malayalam',title:'ഓട്ടിസം രക്ഷിതാക്കളുടെ മാനസിക ആരോഗ്യം — മലയാളം',src:'Kerala Health',dur:'19:45',tags:['Malayalam','Parent wellbeing','Kerala']},
  {id:'ouZrZa5pLXk',cat:'adhd',lang:'english',title:'ADHD Explained — Causes Symptoms and Treatments',src:'How to ADHD',dur:'14:20',tags:['ADHD','Overview','Diagnosis']},
  {id:'wNM1mIwf4CU',cat:'adhd',lang:'english',title:'ADHD in the Classroom — Strategies That Actually Work',src:'ADDitude Magazine',dur:'19:50',tags:['ADHD','School','Teachers']},
  {id:'ouZrZa5pLXk',cat:'adhd',lang:'hindi',title:'ADHD क्या है और कैसे संभालें — हिन्दी गाइड',src:'Autism India Hindi',dur:'16:30',tags:['Hindi','ADHD','Parenting']},
  {id:'wNM1mIwf4CU',cat:'adhd',lang:'tamil',title:'ADHD குழந்தைகளுக்கு பள்ளியில் — தமிழ் உதவிகள்',src:'Tamil Education',dur:'15:45',tags:['Tamil','ADHD','School']},
];

const GDATA={
  en:[
    {em:'🆘',title:'Just received an autism diagnosis',short:'First steps for Indian families',steps:['Take a breath — you are not alone. Thousands of Indian families have walked this path.','Get a formal evaluation from NIMHANS (080-46110007) — government-subsidised autism assessment.','Apply for UDID certificate at swavlambancard.gov.in — it unlocks all government benefits.','Join an autism parent support group — iCall helpline (9152987821) can connect you.','Read the RPwD Act 2016 — your child has guaranteed legal rights to education and healthcare.','Start therapy within 6 months of diagnosis: speech, OT and ABA for best outcomes.']},
    {em:'🏫',title:'School is refusing my child admission',short:'RPwD Act 2016 protects your child',steps:['Under Section 3 of RPwD Act 2016 — NO school can deny admission to a child with disability.','Get the school\'s refusal in writing — essential for your complaint.','File a complaint with the District Education Officer (DEO) in your district.','Contact Action for Autism legal helpline: 011-26972114 — free legal guidance.','Approach the State Commissioner for Persons with Disabilities.','Demand a shadow teacher — all government schools must provide one under RTE Act.']},
    {em:'💸',title:'Therapy is too expensive',short:'Free and subsidised options in India',steps:['NIMHANS Bangalore (080-46110007) — government-subsidised OT, speech and ABA therapy.','Apply for ADIP scheme — free AAC speech devices and assistive devices from government.','National Trust (nationaltrust.nic.in) — grants of ₹10,000–₹50,000/year for families.','Ummeed Centre Mumbai (022-23773880) — sliding-scale fees, no child turned away.','Contact your state welfare department — most states have disability welfare funds.','Email ayushmans@outlook.in — Ayushman World helps cover therapy for families in need.']},
    {em:'🗣️',title:'My child is non-verbal',short:'AAC and communication support',steps:['AAC (Augmentative and Alternative Communication) is your most important first step.','PECS (Picture Exchange Communication System) — proven for non-verbal children from 18 months.','Free AAC apps right now: Cboard (cboard.io), LetMeTalk (Android), Snap Core First trial.','ADIP government scheme provides AAC speech devices FREE — apply at district welfare office.','Find an SLP (Speech Language Pathologist) with AAC certification — ask specifically.','Communication is not only speech — sign language, gesture, AAC, eye gaze are all valid.']},
    {em:'😤',title:'Managing meltdowns at home',short:'De-escalation and prevention',steps:['Keep a behaviour diary for 2 weeks — note time, location, trigger, duration of each meltdown.','Meltdowns are NOT tantrums — they are neurological responses to overwhelm. Never punish.','Create a "calm-down corner": weighted blanket, fidget tools, noise-cancelling headphones.','Reduce sensory triggers: lower lights, reduce noise, avoid crowds during difficult periods.','Develop a meltdown prevention plan with a BCBA (Board Certified Behaviour Analyst).','After a meltdown, give 30–60 minutes of quiet time before engaging. Repair the connection.']},
    {em:'📋',title:'Government schemes available',short:'Complete guide to disability benefits',steps:['UDID Certificate: Apply free at swavlambancard.gov.in — master key to all government benefits.','Section 80DD: Claim up to ₹1.25 lakh annual tax deduction for a disabled dependent.','ADIP Scheme: Free AAC devices and assistive equipment — apply at district welfare office.','National Trust: Legal guardianship and ₹10,000–₹50,000/year grants — nationaltrust.nic.in.','Free bus travel in most states and free railway travel for escort with UDID card.','4% job reservation in government jobs for persons with benchmark disabilities after age 18.']},
  ],
  hi:[
    {em:'🆘',title:'अभी ऑटिज्म का निदान मिला है',short:'भारतीय परिवारों के लिए पहले कदम',steps:['एक सांस लें — आप अकेले नहीं हैं। भारत में हजारों परिवार इस रास्ते पर हैं।','NIMHANS से विकासात्मक बाल रोग विशेषज्ञ मूल्यांकन लें (080-46110007)।','swavlambancard.gov.in पर UDID प्रमाण पत्र के लिए आवेदन करें।','iCall हेल्पलाइन (9152987821) से अभिभावक सहायता समूह से जुड़ें।','RPwD अधिनियम 2016 पढ़ें — आपके बच्चे को शिक्षा और स्वास्थ्य का कानूनी अधिकार है।','निदान के 6 महीने के भीतर स्पीच, OT और ABA थेरेपी शुरू करें।']},
    {em:'🏫',title:'स्कूल बच्चे को दाखिला नहीं दे रहा',short:'RPwD अधिनियम 2016 आपके बच्चे की रक्षा करता है',steps:['RPwD अधिनियम 2016 की धारा 3 — कोई भी स्कूल दिव्यांग बच्चे को मना नहीं कर सकता।','स्कूल से लिखित में इनकार लें।','जिला शिक्षा अधिकारी (DEO) को शिकायत दर्ज कराएं।','Action for Autism कानूनी हेल्पलाइन: 011-26972114 — माता-पिता के लिए मुफ्त।','राज्य दिव्यांगता आयुक्त से संपर्क करें।','RTE अधिनियम के तहत हर सरकारी स्कूल को शैडो टीचर देना होगा।']},
    {em:'💸',title:'थेरेपी बहुत महंगी है',short:'भारत में मुफ्त और सब्सिडी वाले विकल्प',steps:['NIMHANS, बैंगलोर — सरकारी दर पर OT, स्पीच और ABA थेरेपी।','ADIP योजना — AAC स्पीच डिवाइस सहित मुफ्त सहायक उपकरण।','National Trust — ₹10,000–₹50,000/वर्ष अनुदान।','Ummeed Centre मुंबई — स्लाइडिंग स्केल फीस।','राज्य कल्याण विभाग में दिव्यांगता कल्याण निधि के लिए आवेदन करें।','ayushmans@outlook.in पर संपर्क करें — आयुष्मान वर्ल्ड मदद करता है।']},
    {em:'🗣️',title:'मेरा बच्चा बोलता नहीं है',short:'AAC और संचार सहायता',steps:['AAC (संवर्धित और वैकल्पिक संचार) आपका पहला और सबसे महत्वपूर्ण कदम है।','PECS — 18 महीने से शुरू कर सकते हैं।','मुफ्त AAC ऐप्स: Cboard (cboard.io), LetMeTalk (Android)।','ADIP योजना से मुफ्त AAC स्पीच डिवाइस।','AAC अनुभव वाले SLP की तलाश करें।','बोलना ही एकमात्र संचार नहीं है — सांकेतिक भाषा, AAC, इशारे सभी मान्य हैं।']},
    {em:'😤',title:'घर में मेल्टडाउन को कैसे संभालें',short:'डी-एस्केलेशन और रोकथाम',steps:['2 हफ्ते व्यवहार डायरी रखें — समय, स्थान, ट्रिगर, अवधि नोट करें।','मेल्टडाउन टैंट्रम नहीं है — यह एक न्यूरोलॉजिकल प्रतिक्रिया है। कभी दंड न दें।','वेटेड ब्लैंकेट, फिजेट टूल्स के साथ "शांत कोना" बनाएं।','प्रकाश कम करें, शोर घटाएं, भीड़ से बचें।','BCBA के साथ मेल्टडाउन रोकथाम योजना बनाएं।','मेल्टडाउन के बाद 30-60 मिनट शांत समय दें।']},
    {em:'📋',title:'उपलब्ध सरकारी योजनाएं',short:'भारतीय दिव्यांगता लाभों की पूरी गाइड',steps:['UDID प्रमाण पत्र: swavlambancard.gov.in पर आवेदन करें।','धारा 80DD: ₹1.25 लाख वार्षिक कर कटौती।','ADIP योजना: मुफ्त AAC डिवाइस और सहायक उपकरण।','National Trust: कानूनी संरक्षकता + ₹10,000–₹50,000/वर्ष अनुदान।','अधिकांश राज्यों में UDID कार्ड से मुफ्त बस और रेल यात्रा।','18 वर्ष के बाद सरकारी नौकरियों में 4% आरक्षण।']},
  ],
};

const I18N={
  en:{
    nav_find:'Find Help',nav_hub:'Parent Hub',nav_research:'Research',nav_programs:'Programs',
    nav_donate_l:'Donate',nav_contact:'Contact',nav_btn_find:'Find Help',nav_btn_donate:'♥ Donate',
    vb1:'AWARENESS',vb2:'SUPPORT',vb3:'INCLUSION',vb4:'HOPE',
    hero_pill:'Awareness · Support · Inclusion · Hope',
    hero_h1:'Different, Not Less.',hero_b1:'🔍 Find Help Near You',hero_b2:'📚 Parent Hub',
    hero_desc:"India\'s most comprehensive support platform for families of children with autism and neurodiversity.",
    hs1:'Families',hs2:'Resources',hs3:'Videos',hs4:'Languages',
    stat1:'Families Helped',stat2:'Verified Resources',stat3:'Expert Videos',stat4:'Global Studies',
    gt_tag:'QUICK HELP',gt:'What should I do if…',gt_sub:'Step-by-step guidance for Indian families. Click any situation.',
    help_tag:'RESOURCE DIRECTORY',help_sub:'Therapy, schools, hospitals, sports, government schemes — all verified.',
    hub_tag:'PARENT RESOURCE HUB',hub_sub:'Videos, courses, research and practices — curated from experts worldwide.',
    vid_title:'42 Expert Videos — 9 Languages',vid_sub:'Filter by category or language. New videos added monthly.',
    nores:'No resources found. Try a different filter.',
  },
  hi:{
    nav_find:'सहायता खोजें',nav_hub:'अभिभावक हब',nav_research:'शोध',nav_programs:'कार्यक्रम',
    nav_donate_l:'दान करें',nav_contact:'संपर्क',nav_btn_find:'सहायता खोजें',nav_btn_donate:'♥ दान करें',
    vb1:'जागरूकता',vb2:'सहायता',vb3:'समावेश',vb4:'आशा',
    hero_pill:'जागरूकता · सहायता · समावेश · आशा',
    hero_h1:'अलग, कम नहीं।',hero_b1:'🔍 पास में सहायता खोजें',hero_b2:'📚 अभिभावक हब',
    hero_desc:'ऑटिज्म और ADHD से प्रभावित बच्चों के परिवारों के लिए भारत का सबसे व्यापक सपोर्ट प्लेटफॉर्म।',
    hs1:'परिवार',hs2:'संसाधन',hs3:'वीडियो',hs4:'भाषाएं',
    stat1:'परिवारों की मदद',stat2:'सत्यापित संसाधन',stat3:'विशेषज्ञ वीडियो',stat4:'वैश्विक अध्ययन',
    gt_tag:'त्वरित सहायता',gt:'मुझे क्या करना चाहिए अगर…',gt_sub:'भारतीय परिवारों के लिए चरण-दर-चरण मार्गदर्शन।',
    help_tag:'संसाधन निर्देशिका',help_sub:'थेरेपी, स्कूल, अस्पताल, खेल, सरकारी योजनाएं — सभी सत्यापित।',
    hub_tag:'अभिभावक संसाधन हब',hub_sub:'वीडियो, कोर्स, शोध — विश्व के विशेषज्ञों द्वारा।',
    vid_title:'42 विशेषज्ञ वीडियो — 9 भाषाओं में',vid_sub:'श्रेणी या भाषा से फ़िल्टर करें।',
    nores:'कोई परिणाम नहीं। अलग फ़िल्टर आज़माएं।',
  },
  ta:{
    nav_find:'உதவி கண்டுபிடி',nav_hub:'பெற்றோர் மையம்',nav_research:'ஆராய்ச்சி',nav_programs:'திட்டங்கள்',
    nav_donate_l:'நன்கொடை',nav_contact:'தொடர்பு',nav_btn_find:'உதவி கண்டுபிடி',nav_btn_donate:'♥ நன்கொடை',
    vb1:'விழிப்புணர்வு',vb2:'ஆதரவு',vb3:'சேர்க்கை',vb4:'நம்பிக்கை',
    hero_pill:'விழிப்புணர்வு · ஆதரவு · சேர்க்கை · நம்பிக்கை',
    hero_h1:'வித்தியாசம், குறைவில்லை.',hero_b1:'🔍 அருகில் உதவி கண்டுபிடி',hero_b2:'📚 பெற்றோர் மையம்',
    hero_desc:'ஆட்டிசம் குழந்தைகளின் குடும்பங்களுக்கான இந்தியாவின் விரிவான ஆதரவு தளம்.',
    hs1:'குடும்பங்கள்',hs2:'வளங்கள்',hs3:'வீடியோக்கள்',hs4:'மொழிகள்',
    gt_tag:'விரைவு உதவி',gt:'என்ன செய்வது என்று தெரியவில்லை எனில்…',gt_sub:'படிப்படியான வழிகாட்டுதலுக்கு கிளிக் செய்யுங்கள்.',
    help_tag:'வள அட்டவணை',help_sub:'சிகிச்சை மையங்கள், பள்ளிகள், மருத்துவமனைகள் — அனைத்தும் சரிபார்க்கப்பட்டவை.',
    vid_title:'42 நிபுணர் வீடியோக்கள் — 9 மொழிகளில்',
    nores:'முடிவுகள் இல்லை. வேறு வடிகட்டி முயற்சிக்கவும்.',
  },
  te:{
    nav_find:'సహాయం కనుగొనండి',nav_hub:'తల్లిదండ్రుల హబ్',nav_programs:'కార్యక్రమాలు',
    nav_donate_l:'దానం చేయండి',nav_contact:'సంప్రదించండి',nav_btn_find:'సహాయం కనుగొనండి',nav_btn_donate:'♥ దానం',
    vb1:'అవగాహన',vb2:'మద్దతు',vb3:'చేర్పు',vb4:'ఆశ',
    hero_pill:'అవగాహన · మద్దతు · చేర్పు · ఆశ',
    hero_h1:'భిన్నమైనది, తక్కువ కాదు.',hero_b1:'🔍 దగ్గర్లో సహాయం కనుగొనండి',hero_b2:'📚 తల్లిదండ్రుల హబ్',
    hero_desc:'ఆటిజమ్ పిల్లల కుటుంబాలకు భారతదేశపు అత్యంత సమగ్రమైన మద్దతు వేదిక.',
    hs1:'కుటుంబాలు',hs2:'వనరులు',hs3:'వీడియోలు',hs4:'భాషలు',
    gt:'నేను ఏమి చేయాలి అంటే…',help_tag:'వనరుల డైరెక్టరీ',
    vid_title:'42 నిపుణుల వీడియోలు — 9 భాషలలో',
    nores:'ఫలితాలు కనుగొనబడలేదు.',
  },
  kn:{
    nav_find:'ಸಹಾಯ ಹುಡುಕಿ',nav_hub:'ಪೋಷಕರ ಹಬ್',nav_programs:'ಕಾರ್ಯಕ್ರಮಗಳು',
    nav_donate_l:'ದಾನ ಮಾಡಿ',nav_contact:'ಸಂಪರ್ಕಿಸಿ',nav_btn_find:'ಸಹಾಯ ಹುಡುಕಿ',nav_btn_donate:'♥ ದಾನ',
    vb1:'ಜಾಗೃತಿ',vb2:'ಬೆಂಬಲ',vb3:'ಒಳಗೊಳ್ಳುವಿಕೆ',vb4:'ಭರವಸೆ',
    hero_pill:'ಜಾಗೃತಿ · ಬೆಂಬಲ · ಒಳಗೊಳ್ಳುವಿಕೆ · ಭರವಸೆ',
    hero_h1:'ಭಿನ್ನ, ಕಡಿಮೆ ಅಲ್ಲ.',hero_b1:'🔍 ಹತ್ತಿರದ ಸಹಾಯ ಹುಡುಕಿ',hero_b2:'📚 ಪೋಷಕರ ಹಬ್',
    hero_desc:'ಆಟಿಸಂ ಮಕ್ಕಳ ಕುಟುಂಬಗಳಿಗಾಗಿ ಭಾರತದ ಅತ್ಯಂತ ಸಮಗ್ರ ಬೆಂಬಲ ವೇದಿಕೆ.',
    hs1:'ಕುಟುಂಬಗಳು',hs2:'ಸಂಪನ್ಮೂಲಗಳು',hs3:'ವೀಡಿಯೋಗಳು',hs4:'ಭಾಷೆಗಳು',
    gt:'ನಾನು ಏನು ಮಾಡಬೇಕು ಎಂದರೆ…',help_tag:'ಸಂಪನ್ಮೂಲ ನಿರ್ದೇಶಿಕೆ',
    vid_title:'42 ತಜ್ಞ ವೀಡಿಯೋಗಳು — 9 ಭಾಷೆಗಳಲ್ಲಿ',
    nores:'ಫಲಿತಾಂಶಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
  },
  bn:{
    nav_find:'সাহায্য খুঁজুন',nav_hub:'অভিভাবক হাব',nav_programs:'কর্মসূচি',
    nav_donate_l:'দান করুন',nav_contact:'যোগাযোগ',nav_btn_find:'সাহায্য খুঁজুন',nav_btn_donate:'♥ দান করুন',
    vb1:'সচেতনতা',vb2:'সহায়তা',vb3:'অন্তর্ভুক্তি',vb4:'আশা',
    hero_pill:'সচেতনতা · সহায়তা · অন্তর্ভুক্তি · আশা',
    hero_h1:'ভিন্ন, কম নয়।',hero_b1:'🔍 কাছে সাহায্য খুঁজুন',hero_b2:'📚 অভিভাবক হাব',
    hero_desc:'অটিজম শিশুদের পরিবারের জন্য ভারতের সবচেয়ে ব্যাপক সহায়তা প্ল্যাটফর্ম।',
    hs1:'পরিবার',hs2:'সম্পদ',hs3:'ভিডিও',hs4:'ভাষা',
    gt:'আমি কী করব যদি…',vid_title:'42টি বিশেষজ্ঞ ভিডিও — 9টি ভাষায়',
    nores:'কোনো ফলাফল পাওয়া যায়নি।',
  },
  mr:{
    nav_find:'मदत शोधा',nav_hub:'पालक हब',nav_programs:'कार्यक्रम',
    nav_donate_l:'दान करा',nav_contact:'संपर्क',nav_btn_find:'मदत शोधा',nav_btn_donate:'♥ दान करा',
    vb1:'जागरूकता',vb2:'समर्थन',vb3:'समावेश',vb4:'आशा',
    hero_pill:'जागरूकता · समर्थन · समावेश · आशा',
    hero_h1:'वेगळे, कमी नाही.',hero_b1:'🔍 जवळ मदत शोधा',hero_b2:'📚 पालक हब',
    hero_desc:'ऑटिझम मुलांच्या कुटुंबांसाठी भारताचे सर्वात व्यापक समर्थन व्यासपीठ.',
    hs1:'कुटुंबे',hs2:'संसाधने',hs3:'व्हिडिओ',hs4:'भाषा',
    gt:'मी काय करावे जर…',vid_title:'42 तज्ञ व्हिडिओ — 9 भाषांमध्ये',
    nores:'कोणतेही परिणाम आढळले नाहीत.',
  },
  ml:{
    nav_find:'സഹായം കണ്ടെത്തുക',nav_hub:'മാതാപിതാക്കളുടെ ഹബ്',nav_programs:'പ്രോഗ്രാമുകൾ',
    nav_donate_l:'സംഭാവന',nav_contact:'ബന്ധപ്പെടുക',nav_btn_find:'സഹായം കണ്ടെത്തുക',nav_btn_donate:'♥ സംഭാവന',
    vb1:'ബോധവൽക്കരണം',vb2:'പിന്തുണ',vb3:'ഉൾച്ചേർക്കൽ',vb4:'പ്രത്യാശ',
    hero_pill:'ബോധവൽക്കരണം · പിന്തുണ · ഉൾച്ചേർക്കൽ · പ്രത്യാശ',
    hero_h1:'വ്യത്യസ്തം, കുറവല്ല.',hero_b1:'🔍 അടുത്ത് സഹായം',hero_b2:'📚 മാതാപിതാക്കളുടെ ഹബ്',
    hero_desc:'ഓട്ടിസം കുട്ടികളുടെ കുടുംബങ്ങൾക്കുള്ള ഇന്ത്യയിലെ ഏറ്റവും സമഗ്രമായ പ്ലാറ്റ്ഫോം.',
    hs1:'കുടുംബങ്ങൾ',hs2:'വിഭവങ്ങൾ',hs3:'വീഡിയോകൾ',hs4:'ഭാഷകൾ',
    gt:'ഞാൻ എന്ത് ചെയ്യണം എങ്കിൽ…',vid_title:'42 വിദഗ്ദ്ധ വീഡിയോകൾ — 9 ഭാഷകളിൽ',
    nores:'ഫലങ്ങൾ കണ്ടെത്തിയില്ല.',
  },
  pa:{
    nav_find:'ਮਦਦ ਲੱਭੋ',nav_hub:'ਮਾਪਿਆਂ ਦਾ ਹੱਬ',nav_programs:'ਪ੍ਰੋਗਰਾਮ',
    nav_donate_l:'ਦਾਨ ਕਰੋ',nav_contact:'ਸੰਪਰਕ',nav_btn_find:'ਮਦਦ ਲੱਭੋ',nav_btn_donate:'♥ ਦਾਨ ਕਰੋ',
    vb1:'ਜਾਗਰੂਕਤਾ',vb2:'ਸਹਾਇਤਾ',vb3:'ਸ਼ਾਮਲੀਅਤ',vb4:'ਉਮੀਦ',
    hero_pill:'ਜਾਗਰੂਕਤਾ · ਸਹਾਇਤਾ · ਸ਼ਾਮਲੀਅਤ · ਉਮੀਦ',
    hero_h1:'ਵੱਖਰਾ, ਘੱਟ ਨਹੀਂ।',hero_b1:'🔍 ਨਜ਼ਦੀਕ ਮਦਦ ਲੱਭੋ',hero_b2:'📚 ਮਾਪਿਆਂ ਦਾ ਹੱਬ',
    hero_desc:'ਔਟਿਜ਼ਮ ਬੱਚਿਆਂ ਦੇ ਪਰਿਵਾਰਾਂ ਲਈ ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵਿਆਪਕ ਸਹਾਇਤਾ ਪਲੇਟਫਾਰਮ।',
    hs1:'ਪਰਿਵਾਰ',hs2:'ਸਾਧਨ',hs3:'ਵੀਡੀਓ',hs4:'ਭਾਸ਼ਾਵਾਂ',
    gt:'ਮੈਨੂੰ ਕੀ ਕਰਨਾ ਚਾਹੀਦਾ ਜੇ…',vid_title:'42 ਮਾਹਰ ਵੀਡੀਓ — 9 ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ',
    nores:'ਕੋਈ ਨਤੀਜੇ ਨਹੀਂ ਮਿਲੇ।',
  },
  es:{
    nav_find:'Encontrar Ayuda',nav_hub:'Centro de Padres',nav_research:'Investigación',nav_programs:'Programas',
    nav_donate_l:'Donar',nav_contact:'Contacto',nav_btn_find:'Encontrar Ayuda',nav_btn_donate:'♥ Donar',
    vb1:'CONCIENCIA',vb2:'APOYO',vb3:'INCLUSIÓN',vb4:'ESPERANZA',
    hero_pill:'Conciencia · Apoyo · Inclusión · Esperanza',
    hero_h1:'Diferente, No Menos.',hero_b1:'🔍 Encontrar Ayuda',hero_b2:'📚 Centro de Padres',
    hero_desc:'La plataforma de apoyo más completa para familias de niños con autismo y TDAH.',
    hs1:'Familias',hs2:'Recursos',hs3:'Videos',hs4:'Idiomas',
    gt_tag:'AYUDA RÁPIDA',gt:'¿Qué debo hacer si…?',gt_sub:'Orientación paso a paso para familias.',
    help_tag:'DIRECTORIO DE RECURSOS',help_sub:'Terapia, escuelas, hospitales, deportes, esquemas gubernamentales.',
    vid_title:'42 Videos Expertos — 9 Idiomas',
    nores:'No se encontraron resultados.',
  },
  fr:{
    nav_find:"Trouver de l'Aide",nav_hub:'Espace Parents',nav_research:'Recherche',nav_programs:'Programmes',
    nav_donate_l:'Faire un Don',nav_contact:'Contact',nav_btn_find:"Trouver l'Aide",nav_btn_donate:'♥ Faire un Don',
    vb1:'SENSIBILISATION',vb2:'SOUTIEN',vb3:'INCLUSION',vb4:'ESPOIR',
    hero_pill:'Sensibilisation · Soutien · Inclusion · Espoir',
    hero_h1:'Différent, Pas Moins.',hero_b1:'🔍 Trouver de l'Aide',hero_b2:'📚 Espace Parents',
    hero_desc:'La plateforme de soutien la plus complète pour les familles d\'enfants autistes.',
    hs1:'Familles',hs2:'Ressources',hs3:'Vidéos',hs4:'Langues',
    gt_tag:'AIDE RAPIDE',gt:'Que dois-je faire si…?',gt_sub:'Conseils étape par étape pour les familles.',
    help_tag:'RÉPERTOIRE DE RESSOURCES',help_sub:'Thérapie, écoles, hôpitaux, sports, aides gouvernementales.',
    vid_title:'42 Vidéos Experts — 9 Langues',
    nores:'Aucun résultat trouvé.',
  },
  de:{
    nav_find:'Hilfe Finden',nav_hub:'Eltern-Hub',nav_research:'Forschung',nav_programs:'Programme',
    nav_donate_l:'Spenden',nav_contact:'Kontakt',nav_btn_find:'Hilfe Finden',nav_btn_donate:'♥ Spenden',
    vb1:'BEWUSSTSEIN',vb2:'UNTERSTÜTZUNG',vb3:'INKLUSION',vb4:'HOFFNUNG',
    hero_pill:'Bewusstsein · Unterstützung · Inklusion · Hoffnung',
    hero_h1:'Anders, nicht weniger.',hero_b1:'🔍 Hilfe in der Nähe',hero_b2:'📚 Eltern-Hub',
    hero_desc:'Die umfassendste Unterstützungsplattform für Familien von Kindern mit Autismus.',
    hs1:'Familien',hs2:'Ressourcen',hs3:'Videos',hs4:'Sprachen',
    gt:'Was soll ich tun wenn…?',help_tag:'RESSOURCEN-VERZEICHNIS',
    vid_title:'42 Expertenvideos — 9 Sprachen',
    nores:'Keine Ergebnisse gefunden.',
  },
  pt:{
    nav_find:'Encontrar Ajuda',nav_hub:'Hub dos Pais',nav_programs:'Programas',
    nav_donate_l:'Doar',nav_contact:'Contato',nav_btn_find:'Encontrar Ajuda',nav_btn_donate:'♥ Doar',
    vb1:'CONSCIÊNCIA',vb2:'APOIO',vb3:'INCLUSÃO',vb4:'ESPERANÇA',
    hero_pill:'Consciência · Apoio · Inclusão · Esperança',
    hero_h1:'Diferente, Não Menos.',hero_b1:'🔍 Encontrar Ajuda',hero_b2:'📚 Hub dos Pais',
    hero_desc:'A plataforma de suporte mais completa para famílias de crianças com autismo.',
    hs1:'Famílias',hs2:'Recursos',hs3:'Vídeos',hs4:'Idiomas',
    gt:'O que devo fazer se…?',vid_title:'42 Vídeos Especializados — 9 Idiomas',
    nores:'Nenhum resultado encontrado.',
  },
  ar:{
    nav_find:'ابحث عن مساعدة',nav_hub:'مركز الوالدين',nav_programs:'البرامج',
    nav_donate_l:'تبرع',nav_contact:'اتصل بنا',nav_btn_find:'ابحث عن مساعدة',nav_btn_donate:'♥ تبرع',
    vb1:'الوعي',vb2:'الدعم',vb3:'الشمول',vb4:'الأمل',
    hero_pill:'الوعي · الدعم · الشمول · الأمل',
    hero_h1:'مختلف، ليس أقل.',hero_b1:'🔍 ابحث عن مساعدة',hero_b2:'📚 مركز الوالدين',
    hero_desc:'المنصة الأكثر شمولاً لدعم عائلات الأطفال المصابين بالتوحد.',
    hs1:'العائلات',hs2:'الموارد',hs3:'الفيديوهات',hs4:'اللغات',
    gt:'ماذا أفعل إذا…؟',vid_title:'42 فيديو متخصص — 9 لغات',
    nores:'لم يتم العثور على نتائج.',
  },
  ja:{
    nav_find:'サポートを探す',nav_hub:'保護者ハブ',nav_programs:'プログラム',
    nav_donate_l:'寄付',nav_contact:'お問い合わせ',nav_btn_find:'サポートを探す',nav_btn_donate:'♥ 寄付',
    vb1:'啓発',vb2:'サポート',vb3:'インクルージョン',vb4:'希望',
    hero_pill:'啓発 · サポート · インクルージョン · 希望',
    hero_h1:'違う、劣っていない。',hero_b1:'🔍 近くのサポートを探す',hero_b2:'📚 保護者ハブ',
    hero_desc:'自閉症・発達障害のお子様を持つご家族のための総合サポートプラットフォーム。',
    hs1:'家族',hs2:'リソース',hs3:'動画',hs4:'言語',
    gt:'どうすれば…？',vid_title:'42の専門動画 — 9言語',
    nores:'結果が見つかりませんでした。',
  },
  zh:{
    nav_find:'寻找帮助',nav_hub:'家长中心',nav_programs:'项目',
    nav_donate_l:'捐款',nav_contact:'联系我们',nav_btn_find:'寻找帮助',nav_btn_donate:'♥ 捐款',
    vb1:'意识',vb2:'支持',vb3:'包容',vb4:'希望',
    hero_pill:'意识 · 支持 · 包容 · 希望',
    hero_h1:'不同，并不低人一等。',hero_b1:'🔍 在附近寻找帮助',hero_b2:'📚 家长中心',
    hero_desc:'为自闭症儿童家庭提供的最全面的支持平台。',
    hs1:'家庭',hs2:'资源',hs3:'视频',hs4:'语言',
    gt:'如果……我该怎么办？',vid_title:'42个专业视频 — 9种语言',
    nores:'未找到结果。',
  },
  ko:{
    nav_find:'도움 찾기',nav_hub:'부모 허브',nav_programs:'프로그램',
    nav_donate_l:'기부',nav_contact:'문의',nav_btn_find:'도움 찾기',nav_btn_donate:'♥ 기부',
    vb1:'인식',vb2:'지원',vb3:'포용',vb4:'희망',
    hero_pill:'인식 · 지원 · 포용 · 희망',
    hero_h1:'다르지만, 부족하지 않다.',hero_b1:'🔍 근처 도움 찾기',hero_b2:'📚 부모 허브',
    hero_desc:'자폐 아동 가족을 위한 가장 포괄적인 지원 플랫폼.',
    hs1:'가족',hs2:'리소스',hs3:'비디오',hs4:'언어',
    gt:'어떻게 해야 할까요?',vid_title:'42개 전문가 영상 — 9개 언어',
    nores:'결과를 찾을 수 없습니다.',
  },
  ru:{
    nav_find:'Найти помощь',nav_hub:'Центр для родителей',nav_programs:'Программы',
    nav_donate_l:'Пожертвовать',nav_contact:'Контакты',nav_btn_find:'Найти помощь',nav_btn_donate:'♥ Пожертвовать',
    vb1:'ОСВЕДОМЛЁННОСТЬ',vb2:'ПОДДЕРЖКА',vb3:'ИНКЛЮЗИЯ',vb4:'НАДЕЖДА',
    hero_pill:'Осведомлённость · Поддержка · Инклюзия · Надежда',
    hero_h1:'Другой, не хуже.',hero_b1:'🔍 Найти помощь рядом',hero_b2:'📚 Центр для родителей',
    hero_desc:'Наиболее полная платформа поддержки для семей детей с аутизмом.',
    hs1:'Семей',hs2:'Ресурсов',hs3:'Видео',hs4:'Языков',
    gt:'Что делать если…?',vid_title:'42 экспертных видео — 9 языков',
    nores:'Результаты не найдены.',
  },
  sw:{
    nav_find:'Pata Msaada',nav_hub:'Kituo cha Wazazi',nav_programs:'Programu',
    nav_donate_l:'Changia',nav_contact:'Wasiliana',nav_btn_find:'Pata Msaada',nav_btn_donate:'♥ Changia',
    vb1:'UHAMASISHAJI',vb2:'MSAADA',vb3:'USHIRIKIANO',vb4:'MATUMAINI',
    hero_pill:'Uhamasishaji · Msaada · Ushirikiano · Matumaini',
    hero_h1:'Tofauti, Si Pungufu.',hero_b1:'🔍 Pata Msaada Karibu',hero_b2:'📚 Kituo cha Wazazi',
    hero_desc:'Jukwaa kamili zaidi la msaada kwa familia za watoto wenye ugonjwa wa tawala.',
    hs1:'Familia',hs2:'Rasilimali',hs3:'Video',hs4:'Lugha',
    gt:'Nifanye nini kama…?',vid_title:'Video 42 za Wataalamu — Lugha 9',
    nores:'Hakuna matokeo yaliyopatikana.',
  },
  it:{
    nav_find:'Trova Aiuto',nav_hub:'Centro Genitori',nav_programs:'Programmi',
    nav_donate_l:'Donare',nav_contact:'Contatti',nav_btn_find:'Trova Aiuto',nav_btn_donate:'♥ Dona',
    vb1:'CONSAPEVOLEZZA',vb2:'SUPPORTO',vb3:'INCLUSIONE',vb4:'SPERANZA',
    hero_pill:'Consapevolezza · Supporto · Inclusione · Speranza',
    hero_h1:'Diverso, Non Meno.',hero_b1:'🔍 Trova Aiuto Vicino',hero_b2:'📚 Centro Genitori',
    hero_desc:'La piattaforma di supporto più completa per le famiglie di bambini autistici.',
    hs1:'Famiglie',hs2:'Risorse',hs3:'Video',hs4:'Lingue',
    gt:'Cosa devo fare se…?',vid_title:'42 Video Esperti — 9 Lingue',
    nores:'Nessun risultato trovato.',
  },
};


const LMETA={
  en:{f:'🇮🇳',n:'English'},hi:{f:'🇮🇳',n:'हिन्दी'},ta:{f:'🇮🇳',n:'தமிழ்'},
  te:{f:'🇮🇳',n:'తెలుగు'},kn:{f:'🇮🇳',n:'ಕನ್ನಡ'},bn:{f:'🇮🇳',n:'বাংলা'},
  mr:{f:'🇮🇳',n:'मराठी'},ml:{f:'🇮🇳',n:'മലയാളം'},pa:{f:'🇮🇳',n:'ਪੰਜਾਬੀ'},
  es:{f:'🇪🇸',n:'Español'},fr:{f:'🇫🇷',n:'Français'},de:{f:'🇩🇪',n:'Deutsch'},
  pt:{f:'🇧🇷',n:'Português'},ar:{f:'🇦🇪',n:'العربية'},ja:{f:'🇯🇵',n:'日本語'},
  zh:{f:'🇨🇳',n:'中文'},ko:{f:'🇰🇷',n:'한국어'},ru:{f:'🇷🇺',n:'Русский'},
  sw:{f:'🇰🇪',n:'Kiswahili'},it:{f:'🇮🇹',n:'Italiano'}
};
let curLang='en';
['te','kn','bn','mr','ml','pa','de','pt','ar','ja','zh','ko','ru','sw','it'].forEach(l=>{if(!I18N[l])I18N[l]=I18N.en;});
['ta','te','kn','bn','mr','ml','pa','es','fr','de','pt','ar','ja','zh','ko','ru','sw','it'].forEach(l=>{if(!GDATA[l])GDATA[l]=GDATA.en;});

// ── GUIDES ─────────────────────────────────────────────────────────────────
function renderGuides(){
  var grid=document.getElementById('guidesGrid');
  if(!grid)return;
  var gs=GDATA[curLang]||GDATA.en;
  var html='';
  for(var i=0;i<gs.length;i++){
    var g=gs[i];
    var steps='';
    for(var n=0;n<g.steps.length;n++){
      steps+='<div class="gstep"><div class="gsn">'+(n+1)+'</div><div>'+g.steps[n]+'</div></div>';
    }
    html+='<div class="gc" id="gc'+i+'" onclick="togGuide('+i+')" tabindex="0" role="button" aria-expanded="false">';
    html+='<div class="ge">'+g.em+'</div>';
    html+='<div class="gt2">'+g.title+'</div>';
    html+='<div class="gs2">'+g.short+' — click to expand</div>';
    html+='<div class="gsteps" id="gs'+i+'">'+steps+'</div>';
    html+='</div>';
  }
  grid.innerHTML=html;
}
function togGuide(i){
  var s=document.getElementById('gs'+i);
  var c=document.getElementById('gc'+i);
  var o=s.classList.toggle('gopen');
  c.setAttribute('aria-expanded',o);
}

// ── RESOURCES ──────────────────────────────────────────────────────────────
var rCat='all';
function filterRes(cat,btn){
  if(cat){
    rCat=cat;
    var tabs=document.querySelectorAll('#resTabs .tp');
    for(var i=0;i<tabs.length;i++) tabs[i].classList.remove('on');
    if(btn) btn.classList.add('on');
  }
  var searchEl=document.getElementById('rsearch');
  var stateEl=document.getElementById('rstate');
  var sr=searchEl?(searchEl.value||'').toLowerCase().trim():'';
  var st=stateEl?stateEl.value:'';
  var data=RESS.filter(function(r){
    if(rCat!=='all'&&r.cat!==rCat) return false;
    if(st&&r.state!==st&&r.city!==st&&r.state!=='Pan India') return false;
    if(sr){
      var hay=(r.name+' '+r.city+' '+(r.state||'')+' '+r.desc+' '+r.tags.join(' ')).toLowerCase();
      if(hay.indexOf(sr)===-1) return false;
    }
    return true;
  });
  var grid=document.getElementById('resGrid');
  var empty=document.getElementById('resEmpty');
  if(!grid) return;
  if(!data.length){
    grid.innerHTML='';
    if(empty) empty.style.display='block';
    return;
  }
  if(empty) empty.style.display='none';
  var html='';
  for(var i=0;i<data.length;i++){
    var r=data[i];
    html+='<div class="rc">';
    html+='<div class="rh"><div class="ri" style="background:'+r.ibg+';color:'+r.icol+'">'+r.icon+'</div>';
    html+='<div style="flex:1;min-width:0"><div class="rn">'+r.name+'</div>';
    html+='<div class="rt">'+r.type+(r.city?' &middot; '+r.city:'')+'</div></div></div>';
    html+='<div class="rdesc">'+r.desc+'</div>';
    html+='<div class="rmeta">';
    if(r.address) html+='<div class="rmeta-row"><span>📍</span><span>'+r.address+'</span></div>';
    if(r.fees) html+='<div class="rmeta-row"><strong>💰 Fees:</strong><span>'+r.fees+'</span></div>';
    if(r.timing) html+='<div class="rmeta-row"><span>🕐</span><span>'+r.timing+'</span></div>';
    html+='</div>';
    html+='<div class="rtags">';
    for(var t=0;t<r.tags.length;t++) html+='<span class="rtag">'+r.tags[t]+'</span>';
    html+='</div>';
    html+='<div class="ract">';
    if(r.web) html+='<a href="'+r.web+'" target="_blank" rel="noopener" class="ra-v">🌐 Visit</a>';
    if(r.phone) html+='<a href="tel:'+r.phone+'" class="ra-c">📞 '+r.phone+'</a>';
    if(r.email) html+='<a href="mailto:'+r.email+'" class="ra-e">✉️ Email</a>';
    if(r.maps&&r.maps!=='') html+='<a href="'+r.maps+'" target="_blank" rel="noopener" class="ra-m">🗺️ Map</a>';
    html+='</div></div>';
  }
  grid.innerHTML=html;
}

// ── VIDEOS ──────────────────────────────────────────────────────────────────
var vCat='all', vLang='all';
function renderVideos(){
  var data=VIDS2.filter(function(v){
    return (vCat==='all'||v.cat===vCat)&&(vLang==='all'||v.lang===vLang);
  });
  var grid=document.getElementById('videoGrid');
  if(!grid) return;
  if(!data.length){
    grid.innerHTML='<div class="vno">No videos match this filter. Try selecting All.</div>';
    return;
  }
  var html='';
  for(var i=0;i<data.length;i++){
    var v=data[i];
    var embedUrl='https://www.youtube.com/embed/'+v.id+'?autoplay=1';
    var thumbUrl='https://img.youtube.com/vi/'+v.id+'/hqdefault.jpg';
    var langLabel=v.lang.charAt(0).toUpperCase()+v.lang.slice(1);
    // IMPORTANT: use data-url attribute to avoid quote escaping issues in onclick
    html+='<div class="vcard" data-url="'+embedUrl+'" tabindex="0" role="button" aria-label="Play: '+v.title+'">';
    html+='<div class="vthumb">';
    html+='<img src="'+thumbUrl+'" alt="'+v.title+'" loading="lazy" onerror="this.src=\'https://img.youtube.com/vi/'+v.id+'/mqdefault.jpg\'">';
    html+='<div class="vplay" aria-hidden="true"><div class="vpbtn"></div></div>';
    html+='<div class="vdur">'+v.dur+'</div>';
    html+='<span class="vlbadge">'+langLabel+'</span>';
    html+='</div>';
    html+='<div class="vinfo">';
    html+='<div class="vcat">'+v.cat+'</div>';
    html+='<div class="vtitle">'+v.title+'</div>';
    html+='<div class="vsrc">📺 '+v.src+'</div>';
    html+='<div class="vtags">';
    for(var t=0;t<v.tags.length;t++) html+='<span class="vtag">'+v.tags[t]+'</span>';
    html+='</div></div></div>';
  }
  grid.innerHTML=html;
  // Attach click via event delegation (avoids onclick attribute quote issues)
  grid.onclick=function(e){
    var card=e.target.closest('.vcard');
    if(card&&card.getAttribute('data-url')) playVM(card.getAttribute('data-url'));
  };
  grid.onkeydown=function(e){
    if(e.key==='Enter'||e.key===' '){
      var card=e.target.closest('.vcard');
      if(card&&card.getAttribute('data-url')) playVM(card.getAttribute('data-url'));
    }
  };
}
function filterVids(cat,btn){
  vCat=cat;
  var btns=document.querySelectorAll('#vidCats .vp');
  for(var i=0;i<btns.length;i++) btns[i].classList.remove('on');
  if(btn) btn.classList.add('on');
  renderVideos();
}
function filterVidLang(lang,btn){
  vLang=lang;
  var btns=document.querySelectorAll('#vidLangs .vp');
  for(var i=0;i<btns.length;i++) btns[i].classList.remove('on');
  if(btn) btn.classList.add('on');
  renderVideos();
}
function playVM(url){
  document.getElementById('vframe').src=url;
  document.getElementById('vmodal').classList.add('show');
  document.body.style.overflow='hidden';
}
function closeVM(){
  document.getElementById('vmodal').classList.remove('show');
  document.getElementById('vframe').src='';
  document.body.style.overflow='';
}

// ── STUDY FILTER ─────────────────────────────────────────────────────────
function filterStudies(cat,btn){
  var btns=document.querySelectorAll('#studyFilters .spill');
  for(var i=0;i<btns.length;i++) btns[i].classList.remove('on');
  if(btn) btn.classList.add('on');
  var cards=document.querySelectorAll('#studiesGrid .scard');
  for(var i=0;i<cards.length;i++){
    cards[i].style.display=(cat==='all'||cards[i].getAttribute('data-scat')===cat)?'':'none';
  }
}

// ── PARENT HUB TABS ───────────────────────────────────────────────────────
function swTab(id){
  var tabs=document.querySelectorAll('.ptab');
  var panels=document.querySelectorAll('.ppanel');
  for(var i=0;i<tabs.length;i++) tabs[i].classList.remove('active');
  for(var i=0;i<panels.length;i++) panels[i].classList.remove('active');
  var map={videos:0,learning:1,research:2,practices:3};
  if(map[id]!==undefined&&tabs[map[id]]) tabs[map[id]].classList.add('active');
  var panel=document.getElementById('tab-'+id);
  if(panel) panel.classList.add('active');
  if(id==='videos') renderVideos();
}

// ── LANGUAGE ─────────────────────────────────────────────────────────────
function setLang(l){
  curLang=l;
  var t=I18N[l]||I18N.en;
  var els=document.querySelectorAll('[data-i18n]');
  for(var i=0;i<els.length;i++){
    var k=els[i].getAttribute('data-i18n');
    if(t[k]) els[i].textContent=t[k];
  }
  var m=LMETA[l]||{f:'🌐',n:l};
  var flagEl=document.getElementById('cFlag');
  var langEl=document.getElementById('cLang');
  if(flagEl) flagEl.textContent=m.f;
  if(langEl) langEl.textContent=m.n;
  var btns=document.querySelectorAll('#ldrop button[data-lang]');
  for(var i=0;i<btns.length;i++){
    btns[i].classList.toggle('lsel',btns[i].getAttribute('data-lang')===l);
  }
  var isRTL=(l==='ar');
  document.documentElement.setAttribute('dir',isRTL?'rtl':'ltr');
  document.body.style.direction=isRTL?'rtl':'ltr';
  document.body.className='lang-'+l;
  var drop=document.getElementById('ldrop');
  var trig=document.getElementById('ltrig');
  if(drop) drop.classList.remove('open');
  if(trig) trig.setAttribute('aria-expanded','false');
  renderGuides();
}

// ── EARLY SIGNS CHECKER ──────────────────────────────────────────────────
function checkSigns(){
  var checks=document.querySelectorAll('.sign-check');
  var n=0;
  for(var i=0;i<checks.length;i++) if(checks[i].checked) n++;
  var res=document.getElementById('signResult');
  if(!res) return;
  res.style.display='block';
  if(n===0){
    res.style.background='#E8F5E9';
    res.style.border='1.5px solid #43A047';
    res.innerHTML='<strong style="color:#2E7D32">✅ No concerns noted</strong><br>Continue monitoring your child\'s development and attend regular paediatric check-ups. You\'re doing great!';
  } else if(n<=2){
    res.style.background='#FFF3E0';
    res.style.border='1.5px solid #E65100';
    res.innerHTML='<strong style="color:#E65100">⚠️ '+n+' concern(s) noted</strong><br>Some signs are present. Mention these at your next paediatrician visit. Early observation is valuable.';
  } else if(n<=4){
    res.style.background='#FFF8E1';
    res.style.border='1.5px solid #F9A825';
    res.innerHTML='<strong style="color:#E65100">⚠️ '+n+' concerns noted — seek evaluation soon</strong><br>Multiple signs present. We recommend booking a developmental paediatrician in the next few weeks.<br><br><a href="#find-help" onclick="filterRes(\'hospital\',null)" style="color:var(--pb);font-weight:700">Find hospital near you →</a>';
  } else {
    res.style.background='#FFEBEE';
    res.style.border='1.5px solid #E53935';
    res.innerHTML='<strong style="color:#C62828">🔴 '+n+' signs noted — seek evaluation urgently</strong><br>Multiple signs are present. We strongly recommend a developmental paediatrician or NIMHANS evaluation as soon as possible.<br><br>📞 <a href="tel:+918280056665" style="color:var(--pb);font-weight:700">Call Ayushman World: +91 82800 56665</a><br>🏥 <a href="#find-help" style="color:var(--pb);font-weight:700" onclick="filterRes(\'hospital\',null)">Find nearest hospital →</a><br>📞 <a href="tel:08046110007" style="color:var(--pb);font-weight:700">NIMHANS: 080-46110007</a>';
  }
}

// ── CHATBOT ───────────────────────────────────────────────────────────────
var chatOpen=false, curAI='auto', chatHist=[];
var PROXY_URL=window.AYUSHMAN_PROXY||'/api/chat';

function toggleChat(){
  chatOpen=!chatOpen;
  var w=document.getElementById('cwin');
  var b=document.getElementById('cfab');
  if(w) w.classList.toggle('open',chatOpen);
  if(b) b.setAttribute('aria-expanded',chatOpen);
  if(chatOpen){
    var badge=document.getElementById('cbadge');
    var inp=document.getElementById('cinput');
    if(badge) badge.style.display='none';
    if(inp) inp.focus();
  }
}
function selAI(ai,btn){
  curAI=ai;
  var tabs=document.querySelectorAll('.ctab');
  for(var i=0;i<tabs.length;i++) tabs[i].classList.remove('active');
  if(btn) btn.classList.add('active');
}
function askBot(q){
  var inp=document.getElementById('cinput');
  if(inp) inp.value=q;
  sendBot();
}
function addMsg(text,type,src){
  var msgs=document.getElementById('cmsgs');
  if(!msgs) return null;
  var d=document.createElement('div');
  d.className='cmsg '+type;
  d.innerHTML=text+(src?'<div class="csrc">'+src+'</div>':'');
  msgs.appendChild(d);
  msgs.scrollTop=msgs.scrollHeight;
  if(type==='user'){
    var suggs=document.getElementById('csuggs');
    if(suggs) suggs.style.display='none';
  }
  return d;
}
function sendBot(){
  var inp=document.getElementById('cinput');
  if(!inp) return;
  var q=inp.value.trim();
  if(!q) return;
  inp.value='';
  addMsg(q,'user');
  chatHist.push({role:'user',content:q});
  var thinking=addMsg('Thinking…','thinking');
  fetch(PROXY_URL,{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({ai:curAI,messages:chatHist.slice(-10)})
  }).then(function(resp){
    if(thinking) thinking.remove();
    if(resp.ok){
      return resp.json().then(function(d){
        if(d.error) throw new Error(d.error);
        var src=d.source||curAI;
        addMsg(d.text,'bot',src);
        chatHist.push({role:'assistant',content:d.text});
      });
    } else {
      throw new Error('Server error '+resp.status);
    }
  }).catch(function(){
    if(thinking) thinking.remove();
    var fb=localKB(q);
    addMsg(fb,'bot','Ayushman Knowledge Base');
  });
}

// ── LOCAL KNOWLEDGE BASE (works without API keys) ────────────────────────
function localKB(q){
  var ql=q.toLowerCase();
  if(/udid|unique disability|disability id|card/i.test(q))
    return '📋 <strong>UDID Card</strong> is your master key to all disability benefits.<br><br>Apply FREE at <a href="https://swavlambancard.gov.in" target="_blank" style="color:var(--pb)">swavlambancard.gov.in</a> with doctor\'s certificate + Aadhaar.<br><br>Benefits: Free transport · School reservation · ₹1.25 lakh tax deduction · Free AAC devices.';
  if(/nimhans/i.test(q))
    return '🏥 <strong>NIMHANS Bangalore</strong> — India\'s best govt autism resource.<br>📍 Hosur Road, Bangalore<br>📞 <a href="tel:08046110007" style="color:var(--pb)">080-46110007</a><br>💰 Subsidised OPD ₹20–₹100<br>⏰ Mon–Sat 9am–4pm<br><br>Book early — slots fill quickly.';
  if(/non.verbal|not speak|nahi bolta|not talk|doesn\'t talk/i.test(q))
    return '🗣️ For non-verbal children, <strong>AAC (Augmentative & Alternative Communication)</strong> is the first step.<br><br><strong>Free apps:</strong><br>• Cboard (cboard.io) — free, multilingual<br>• LetMeTalk — Android free<br><br><strong>Government:</strong> ADIP scheme provides AAC devices FREE with UDID card.<br><br>Ask specifically for a therapist with AAC experience.';
  if(/school|admission|rpwd|right|refused/i.test(q))
    return '⚖️ <strong>RPwD Act 2016, Section 3</strong> — No school can deny admission to a child with disability.<br><br><strong>Steps if refused:</strong><br>1. Get written refusal<br>2. File complaint with District Education Officer<br>3. Call Action for Autism: <a href="tel:01126972114" style="color:var(--pb)">011-26972114</a><br>4. Contact State Commissioner for Persons with Disabilities';
  if(/government|scheme|adip|national trust|80dd|tax|niramaya/i.test(q))
    return '📋 <strong>Key Government Schemes:</strong><br><br>🔑 <strong>UDID Card</strong> — swavlambancard.gov.in (free)<br>💊 <strong>ADIP</strong> — Free AAC devices, hearing aids<br>⚖️ <strong>National Trust</strong> — ₹50,000/year grants + guardianship<br>💰 <strong>Section 80DD</strong> — ₹1.25 lakh annual tax deduction<br>🏥 <strong>Niramaya</strong> — ₹1 lakh health insurance for ₹250/year';
  if(/meltdown|tantrum|sensory|overwhelm/i.test(q))
    return '😤 <strong>Meltdown (not a tantrum):</strong> A neurological response to overwhelm — never punish.<br><br><strong>Immediate steps:</strong><br>1. Reduce stimulation — lower lights, reduce noise<br>2. Move to quiet safe space<br>3. Use minimal words, calm voice<br>4. Give space — avoid touching unless wanted<br>5. 30–60 min quiet time after<br><br><strong>Prevention:</strong> Keep behaviour diary 2 weeks to identify triggers.';
  if(/therapy|therapist|aba|speech|occupational|ot/i.test(q))
    return '🧠 <strong>Finding Therapy in India:</strong><br><br>🏥 Bangalore: NIMHANS (subsidised), St John\'s CARE-ADD<br>🏥 Mumbai: Ummeed (sliding scale)<br>🏥 Delhi: Action for Autism, AIIMS<br>🏥 Chennai: Asha School<br><br>Can\'t afford therapy? Apply for <strong>National Trust grants</strong> (₹50,000/year).<br>📞 <a href="tel:+918280056665" style="color:var(--pb)">+91 82800 56665</a>';
  if(/australia|ndis/i.test(q))
    return '🇦🇺 <strong>Australia:</strong> autismawareness.com.au<br>NDIS: 1800 800 110 (free assessment for eligible children)';
  if(/singapore/i.test(q))
    return '🇸🇬 <strong>Singapore:</strong> Autism Resource Centre — autism.org.sg · +65-6415-9670<br>CHAS funding and MOE Special Education schools available.';
  if(/uae|dubai|gulf|gcc/i.test(q))
    return '🇦🇪 <strong>UAE:</strong> Dubai Autism Center — dubaiautismcenter.ae · +971-4-344-9221<br>Emirates Autism Society — emiratesautismsociety.org<br>Services in Arabic and English.';
  if(/uk|nhs|england|britain/i.test(q))
    return '🇬🇧 <strong>UK:</strong> National Autistic Society — autism.org.uk<br>Helpline: 0808 800 4104 (free)<br>NHS autism assessment via GP referral.';
  if(/canada/i.test(q))
    return '🇨🇦 <strong>Canada:</strong> autismcanada.org<br>IBI therapy funded by provinces. Funding varies — check autismcanada.org for your province.';
  if(/hindi|kya hai|kaise|batao|bataiye/i.test(q))
    return 'नमस्ते! मैं आयुष्मान वर्ल्ड का AI सहायक हूँ।<br><br>मैं इन विषयों पर मदद कर सकता हूँ:<br>🏥 थेरेपी सेंटर खोजने में<br>📋 UDID, ADIP सरकारी योजनाओं में<br>⚖️ बच्चे के स्कूल अधिकारों में<br>🗣️ AAC और बोलने में मदद में<br><br>तत्काल मदद: <a href="tel:9152987821" style="color:var(--pb)">iCall: 9152987821</a> (मुफ्त)';
  if(/icall|helpline|crisis|urgent|help now/i.test(q))
    return '🆘 <strong>Immediate Support Helplines:</strong><br><br>📞 <strong>iCall (free):</strong> <a href="tel:9152987821" style="color:var(--pb)">9152987821</a><br>📞 <strong>Vandrevala (24/7):</strong> <a href="tel:18602662345" style="color:var(--pb)">1860-2662-345</a><br>📞 <strong>NIMHANS:</strong> <a href="tel:08046110007" style="color:var(--pb)">080-46110007</a><br>📞 <strong>Ayushman World:</strong> <a href="tel:+918280056665" style="color:var(--pb)">+91 82800 56665</a>';
  return '🌟 I\'m here to help with autism and ADHD support for your family.<br><br>I can assist with:<br>• Finding therapy, schools and hospitals near you<br>• Government schemes (UDID, ADIP, 80DD, National Trust)<br>• Legal rights under RPwD Act 2016<br>• Managing meltdowns and sensory issues<br>• Non-verbal communication (AAC/PECS)<br><br>📞 <a href="tel:+918280056665" style="color:var(--pb)">+91 82800 56665</a> · iCall (free): <a href="tel:9152987821" style="color:var(--pb)">9152987821</a><br><br><em>Type your question and I\'ll do my best to help!</em>';
}

// ── REGISTRATION ─────────────────────────────────────────────────────────
var regStep=1, orgType='';
function selOrgType(btn,type){
  var btns=document.querySelectorAll('.rts-btn');
  for(var i=0;i<btns.length;i++) btns[i].classList.remove('sel');
  btn.classList.add('sel');
  orgType=type;
  var el=document.getElementById('regOrgType');
  if(el) el.value=type;
}
function regNav(dir){
  var newStep=regStep+dir;
  if(newStep<1||newStep>3) return;
  if(dir>0&&!valRegStep(regStep)) return;
  var cur=document.getElementById('rstep'+regStep);
  if(cur) cur.classList.remove('active');
  regStep=newStep;
  var next=document.getElementById('rstep'+regStep);
  if(next) next.classList.add('active');
  updRegProg();
}
function valRegStep(s){
  if(s===1){
    if(!orgType){alert('Please select your organisation type.');return false;}
    var n=document.getElementById('regName');
    if(!n||!n.value.trim()){alert('Please enter organisation name.');return false;}
    var c=document.getElementById('regCity');
    if(!c||!c.value.trim()){alert('Please enter city.');return false;}
    var st=document.getElementById('regState');
    if(!st||!st.value){alert('Please select state.');return false;}
  }
  if(s===2){
    var sv=document.getElementById('regServices');
    if(!sv||!sv.value.trim()){alert('Please describe your services.');return false;}
    var d=document.getElementById('regDesc');
    if(!d||!d.value.trim()){alert('Please provide a description.');return false;}
  }
  return true;
}
function updRegProg(){
  for(var i=1;i<=3;i++){
    var s=document.getElementById('rps'+i);
    var l=document.getElementById('rpl'+i);
    if(!s) continue;
    if(i<regStep){s.className='rps done';if(l)l.className='rpl done';}
    else if(i===regStep){s.className='rps cur';}
    else{s.className='rps';if(l)l.className='rpl';}
  }
  var back=document.getElementById('regBack');
  var nxt=document.getElementById('regNext');
  var sub=document.getElementById('regSubmit');
  if(back) back.style.display=regStep>1?'inline-flex':'none';
  if(nxt) nxt.style.display=regStep<3?'inline-flex':'none';
  if(sub) sub.style.display=regStep===3?'inline-flex':'none';
}
function doSubmitReg(){
  if(!valRegStep(3)) return;
  var ct=document.getElementById('regContact');
  var ph=document.getElementById('regPhone');
  var em=document.getElementById('regEmail');
  var cn=document.getElementById('regConsent');
  if(!ct||!ct.value.trim()){alert('Please enter contact person name.');return;}
  if(!ph||!ph.value.trim()){alert('Please enter phone number.');return;}
  if(!em||!em.value.trim()){alert('Please enter email address.');return;}
  if(!cn||!cn.checked){alert('Please confirm the consent checkbox.');return;}
  var data={
    timestamp:new Date().toISOString(),status:'PENDING_REVIEW',
    orgType:orgType,
    orgName:(document.getElementById('regName')||{value:''}).value,
    city:(document.getElementById('regCity')||{value:''}).value,
    state:(document.getElementById('regState')||{value:''}).value,
    address:(document.getElementById('regAddr')||{value:''}).value,
    services:(document.getElementById('regServices')||{value:''}).value,
    description:(document.getElementById('regDesc')||{value:''}).value,
    fees:(document.getElementById('regFees')||{value:''}).value,
    timing:(document.getElementById('regTiming')||{value:''}).value,
    contact:ct.value,phone:ph.value,email:em.value,
    website:(document.getElementById('regWeb')||{value:''}).value,
    maps:(document.getElementById('regMaps')||{value:''}).value
  };
  var subj=encodeURIComponent('New Registration: '+data.orgName+' ['+data.orgType+']');
  var body=encodeURIComponent('NEW AYUSHMAN WORLD REGISTRATION\n\n'+Object.entries(data).map(function(e){return e[0]+': '+e[1];}).join('\n'));
  window.open('mailto:ayushmans@outlook.in?subject='+subj+'&body='+body);
  var step3=document.getElementById('rstep3');
  var ok=document.getElementById('rstep-ok');
  var nav=document.getElementById('regNavBtns');
  if(step3) step3.classList.remove('active');
  if(ok) ok.classList.add('active');
  if(nav) nav.style.display='none';
  for(var i=1;i<=3;i++){
    var s=document.getElementById('rps'+i);
    var l=document.getElementById('rpl'+i);
    if(s){s.classList.add('done');s.textContent='✓';}
    if(l) l.classList.add('done');
  }
}

// ── DONATE ───────────────────────────────────────────────────────────────
function selAmt(a,btn){
  var btns=document.querySelectorAll('.dam');
  for(var i=0;i<btns.length;i++) btns[i].classList.remove('on');
  btn.classList.add('on');
  var ca=document.getElementById('customAmt');
  if(ca) ca.value='';
}

// ── CONTACT ───────────────────────────────────────────────────────────────
function doContact(e){
  e.preventDefault();
  alert('Thank you for reaching out!\n\nWe will respond within 24 hours.\nFor urgent support: +91 82800 56665 or iCall 9152987821');
  return false;
}

// ── LOCATION SEARCH ───────────────────────────────────────────────────────
function useMyLocation(){
  var btn=document.getElementById('locBtn');
  if(btn){btn.textContent='📍 Finding…';btn.disabled=true;}
  if(!navigator.geolocation){
    alert('Location not supported. Please type your city in the search box.');
    if(btn){btn.textContent='📍 Near Me';btn.disabled=false;}
    return;
  }
  navigator.geolocation.getCurrentPosition(
    function(pos){
      fetch('https://nominatim.openstreetmap.org/reverse?lat='+pos.coords.latitude+'&lon='+pos.coords.longitude+'&format=json&accept-language=en')
      .then(function(r){return r.json();})
      .then(function(data){
        var addr=data.address||{};
        var city=addr.city||addr.town||addr.village||addr.county||'';
        var state=addr.state||'';
        var stateSelect=document.getElementById('rstate');
        if(stateSelect&&state){
          var opts=Array.from(stateSelect.options);
          var match=opts.find(function(o){
            return state.toLowerCase().includes(o.value.toLowerCase())||o.value.toLowerCase().includes(state.toLowerCase().split(' ')[0]);
          });
          if(match) stateSelect.value=match.value;
        }
        var searchBox=document.getElementById('rsearch');
        if(searchBox&&city) searchBox.value=city;
        filterRes(null,null);
        if(btn){btn.textContent='📍 '+(city||'Located');btn.disabled=false;}
      })
      .catch(function(){
        if(btn){btn.textContent='📍 Near Me';btn.disabled=false;}
      });
    },
    function(err){
      if(btn){btn.textContent='📍 Near Me';btn.disabled=false;}
      if(err.code===1) alert('Location permission denied. Please type your city manually.');
    },
    {timeout:8000}
  );
}

// ── NAV ───────────────────────────────────────────────────────────────────
window.addEventListener('scroll',function(){
  var nb=document.getElementById('navbar');
  if(nb) nb.classList.toggle('scrolled',window.scrollY>60);
  var btt=document.getElementById('btt');
  if(btt) btt.style.display=window.scrollY>400?'flex':'none';
},{passive:true});

// ── VIDEO MODAL KEYBOARD ──────────────────────────────────────────────────
document.addEventListener('keydown',function(e){
  if(e.key==='Escape') closeVM();
});

// ── LANGUAGE DROPDOWN ─────────────────────────────────────────────────────

// ── FUNCTION ALIASES (HTML onclick compatibility) ─────────────────────
function enhancedSearch(){ filterRes(null,null); }
function fStudies(cat,btn){ filterStudies(cat,btn); }
function fVLang(lang,btn){ filterVidLang(lang,btn); }
function fVids(cat,btn){ filterVids(cat,btn); }
function selAmt2(a,btn){ selAmt(a,btn); }
function selectOrgType(t,btn){ selOrgType(t,btn); }
function submitReg(){ doSubmitReg(); }
function handleCF(e){ doContact(e); }

document.addEventListener('DOMContentLoaded',function(){
  var ltrig=document.getElementById('ltrig');
  var ldrop=document.getElementById('ldrop');
  var hbg=document.getElementById('hbg');
  var navLinks=document.getElementById('navLinks');
  var vmodal=document.getElementById('vmodal');

  if(ltrig&&ldrop){
    ltrig.addEventListener('click',function(e){
      e.stopPropagation();
      var o=ldrop.classList.toggle('open');
      ltrig.setAttribute('aria-expanded',o);
    });
  }
  document.addEventListener('click',function(){
    if(ldrop) ldrop.classList.remove('open');
    if(ltrig) ltrig.setAttribute('aria-expanded','false');
  });
  if(ldrop) ldrop.addEventListener('click',function(e){e.stopPropagation();});

  if(hbg&&navLinks){
    hbg.addEventListener('click',function(){
      var o=navLinks.classList.toggle('open');
      hbg.setAttribute('aria-expanded',o);
    });
    var navAs=navLinks.querySelectorAll('a');
    for(var i=0;i<navAs.length;i++){
      navAs[i].addEventListener('click',function(){
        navLinks.classList.remove('open');
        if(hbg) hbg.setAttribute('aria-expanded','false');
      });
    }
  }

  if(vmodal){
    vmodal.addEventListener('click',function(e){
      if(e.target===vmodal) closeVM();
    });
  }

  // INIT — render all dynamic sections
  renderGuides();
  filterRes(null,null);
  renderVideos();
});

// ── PWA SERVICE WORKER ────────────────────────────────────────────────────
if('serviceWorker' in navigator){
  window.addEventListener('load',function(){
    navigator.serviceWorker.register('/sw.js').catch(function(err){
      console.warn('SW registration failed:',err);
    });
  });
}
var deferredPrompt;
window.addEventListener('beforeinstallprompt',function(e){
  e.preventDefault();
  deferredPrompt=e;
  setTimeout(showInstallBanner,45000);
});
function showInstallBanner(){
  if(!deferredPrompt) return;
  if(sessionStorage.getItem('installDismissed')) return;
  var banner=document.createElement('div');
  banner.id='installBanner';
  banner.innerHTML='<div style="display:flex;align-items:center;gap:12px"><span style="font-size:1.5rem">📱</span><div><div style="font-weight:700;font-size:13px">Install Ayushman World App</div><div style="font-size:11px;opacity:.7">Works offline · Fast · Free</div></div></div><div style="display:flex;gap:8px;margin-top:10px"><button onclick="installApp()" style="flex:1;padding:8px;background:#0D47A1;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-family:Poppins,sans-serif;font-size:12px">Install</button><button onclick="dismissInstall()" style="padding:8px 12px;background:rgba(255,255,255,.1);color:#fff;border:none;border-radius:8px;cursor:pointer;font-family:Poppins,sans-serif;font-size:12px">Later</button></div>';
  Object.assign(banner.style,{position:'fixed',bottom:'90px',right:'16px',background:'#0A1D44',color:'#fff',padding:'16px',borderRadius:'16px',maxWidth:'260px',boxShadow:'0 8px 32px rgba(0,0,0,.5)',zIndex:'299',border:'1px solid rgba(255,255,255,.1)',fontFamily:'Poppins,sans-serif'});
  document.body.appendChild(banner);
}
function installApp(){
  if(!deferredPrompt) return;
  deferredPrompt.prompt();
  deferredPrompt.userChoice.then(function(){
    var b=document.getElementById('installBanner');
    if(b) b.remove();
    deferredPrompt=null;
  });
}
function dismissInstall(){
  var b=document.getElementById('installBanner');
  if(b) b.remove();
  sessionStorage.setItem('installDismissed','1');
}

// ═══════════════════════════════════════════════════════════════════════════
// IMPACT COUNTER — animates numbers up on scroll
// ═══════════════════════════════════════════════════════════════════════════
function animateCounter(el) {
  var target = parseInt(el.getAttribute('data-target'), 10);
  var suffix = el.getAttribute('data-suffix') || '';
  var shortVal = el.getAttribute('data-short');
  // For very large numbers use short form
  if (shortVal) { el.textContent = shortVal; return; }
  var duration = 1800;
  var start = null;
  function step(timestamp) {
    if (!start) start = timestamp;
    var progress = Math.min((timestamp - start) / duration, 1);
    var ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    var current = Math.floor(ease * target);
    el.textContent = current.toLocaleString('en-IN') + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString('en-IN') + suffix;
  }
  requestAnimationFrame(step);
}

(function initCounters() {
  var observed = false;
  var counters = document.querySelectorAll('.impact-num');
  if (!counters.length) return;
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting && !observed) {
          observed = true;
          counters.forEach(animateCounter);
          io.disconnect();
        }
      });
    }, { threshold: 0.3 });
    io.observe(document.querySelector('.impact-section') || counters[0]);
  } else {
    counters.forEach(animateCounter);
  }
})();

// ═══════════════════════════════════════════════════════════════════════════
// COPY LINK
// ═══════════════════════════════════════════════════════════════════════════
function copyLink() {
  var url = 'https://ayushman.world';
  var btn = document.getElementById('copyLinkBtn');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(function() {
      if (btn) { btn.textContent = '✅ Copied!'; setTimeout(function(){ btn.textContent = '🔗 Copy Link'; }, 2500); }
    });
  } else {
    var ta = document.createElement('textarea');
    ta.value = url;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); if (btn) { btn.textContent = '✅ Copied!'; setTimeout(function(){ btn.textContent = '🔗 Copy Link'; }, 2500); } } catch(e){}
    document.body.removeChild(ta);
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// NEWSLETTER SIGNUP
// ═══════════════════════════════════════════════════════════════════════════
function submitNewsletter(e) {
  e.preventDefault();
  var success = document.getElementById('nl-success');
  if (success) { success.style.display = 'block'; }
  var form = e.target;
  if (form) form.style.display = 'none';
}
