import { useEffect, useLayoutEffect, useRef, useState } from "react";

const projects = [
  { title:"ATM Workload Analytics", category:"Performance Analysis", year:"2026", image:null, imageFile:"project-atm-workload.jpg", description:"Analyzed 300,000 synthetic ATM transactions and modeled normal and suspicious workloads through an interactive Streamlit dashboard.", tags:["Python","Streamlit","KMeans","PCA"], github:"https://github.com/San-Yamin/atm-workload-project" },
  { title:"AI Fraud Detection & Adversarial Robustness", category:"AI Security", year:"2026", image:null, imageFile:"project-ai-fraud-detection.jpg", description:"Built an XGBoost-based digital banking fraud detection system with explainability, adversarial testing, and interactive monitoring.", tags:["XGBoost","Adversarial AI","Explainability","Streamlit"], github:"https://github.com/San-Yamin/AI_Fraud_Adversarial" },
  { title:"Intelligent Endpoint DLP System", category:"Endpoint Security", year:"2026", image:null, imageFile:"project-usb-dlp.jpg", description:"Developed a Python endpoint security prototype that monitors USB activity, scans sensitive files, scores risk, and applies Allow, Alert, or Block policies.", tags:["Python","DLP","USB Monitoring","Incident Response"], github:null },
  { title:"USB Sample Enhanced", category:"Endpoint Security", year:"2026", image:null, imageFile:"project-usb-sample-enhanced.jpg", description:"Extended an open-source USB sample project into a modular Python 2.0 package with device detection and monitoring, enforcement policies, and a device registry with history tracking.", tags:["Python","USB Monitoring","Policy Enforcement","OOP"], github:"https://github.com/San-Yamin/usb-sample-enhanced" },
  { title:"CodeVerse", category:"Web Development", year:"2023", image:"/assets/codeverse.jpg", description:"An interactive coding-learning website designed for children aged 6 to 17.", tags:["HTML","CSS","JavaScript"], github:null },
  { title:"Life on Land", category:"Data", year:"2024", image:"/assets/life-on-land.jpg", description:"A database project analyzing Myanmar biodiversity, forest cover, carbon sequestration, and land use.", tags:["MySQL","Data analysis","Sustainability"], github:"https://github.com/San-Yamin/Life-on-Land" },
  { title:"Solar Shine Pathways", category:"Engineering", year:"2024", image:null, imageFile:"project-solar-shine.jpg", description:"A solar-powered streetlight system designed for energy efficiency and safer public spaces.", tags:["Circuits","Solar","Hardware"], github:null },
  { title:"CyberAttack Log Analysis", category:"Distributed Security", year:"2026", image:"/assets/cyberattack.jpg", description:"A distributed system that analyzes network and system logs to identify suspicious activity and cyber threats.", tags:["Python","Hadoop","Log analysis"], github:"https://github.com/San-Yamin/disturbed_cyberattack_log_analysis" },
  { title:"Crypto Escape Room", category:"Cybersecurity", year:"2026", image:"/assets/ctf.jpg", description:"Developed Crypto Escape Room, a cybersecurity learning project using Python Flask.", tags:["Python","Flask","Cryptography"], github:"https://github.com/San-Yamin/crypto-learning-web" },
  { title:"SignLan Bridge", category:"AI · Accessibility", year:"2025", image:"/assets/signlan.jpg", description:"A Python-based system that recognizes ASL hand gestures and translates them into text in real time.", tags:["Python","Prolog","Flask"], github:"https://github.com/San-Yamin/SignLan-Bridge" },
  { title:"Distributed ASL-to-Speech Translation System", category:"Distributed AI · Accessibility", year:"2026", image:null, imageFile:"project-distributed-asl.jpg", description:"A distributed sign-language translation system that separates webcam landmark capture, API coordination, task queues, model inference, and speech generation across scalable services.", tags:["FastAPI","Redis","Celery","MediaPipe"], github:"https://github.com/AhlainmarKyaw/Distributed-ASL-to-Speech-Translation-System" },
  { title:"MSLM Framework", category:"FinTech Security · Research", year:"2026", image:null, imageFile:"project-mslm-framework.jpg", cardImage:"/images-to-add/project-mslm-framework-card.jpg", cardFit:"contain", cardFlush:true, description:"An ICAIT 2026 research project combining chained risk scoring with three-layer FinTech mini-app security. Validated through 80 automated tests and 4,000 synthetic attack trials, with an interactive demo showcasing real-time threat detection and prevention.", tags:["Python","FinTech Security","Risk Modeling","HMAC"], github:"https://github.com/San-Yamin/mslm-framework" },
];

const featuredProjects = [
  projects.find(project => project.title === "Life on Land"),
  projects.find(project => project.title === "AI Fraud Detection & Adversarial Robustness"),
  projects.find(project => project.title === "ATM Workload Analytics"),
];

const exchanges = [
  { slug:"jenesys", title:"JENESYS ASEAN–Japan Students Conference", place:"Japan", role:"One of 7 Myanmar representatives", type:"Student Conference", year:"2026", image:"/images-to-add/jenesys-home.jpg", gallery:[{file:"jenesys-home.jpg"},{file:"experience-jenesys-02.jpg"},{file:"experience-jenesys-03.jpg"},{file:"experience-jenesys-04.jpg"}], summary:"Joined discussions, workshops, and collaborative activities with students from ASEAN countries and Japan, exploring culture, innovation, and regional cooperation." },
  { slug:"rok-mekong", title:"ROK–Mekong Youth Group Workshop", place:"South Korea", role:"One of 5 Myanmar delegates", type:"Youth Workshop", year:"2025", image:"/images-to-add/rok-mekong.jpg?v=2", gallery:[{src:"/images-to-add/rok-mekong.jpg?v=2"},{file:"experience-rok-mekong-02.jpg"},{file:"experience-rok-mekong-03.jpg"},{file:"experience-rok-mekong-04.jpg"},{file:"experience-rok-mekong-05.jpg"},{file:"experience-rok-mekong-06.jpg"}], summary:"Explored advanced science and technology through lectures and visits to KISTI, KAIST, and ETRI while building cross-cultural connections." },
  { slug:"aaylf", title:"ASEAN–Australia Young Leaders Forum", place:"Vietnam", role:"One of 3 Myanmar delegates", type:"Leadership Forum", year:"2024", image:"/assets/aaylf.jpg", gallery:[{src:"/assets/aaylf.jpg"},{file:"experience-aaylf-02.jpg"},{file:"experience-aaylf-03.jpg"},{file:"experience-aaylf-04.jpg"}], summary:"Contributed to leadership development and discussions on regional technology challenges and ASEAN–Australia relations." },
  { slug:"hpair-2024", title:"Harvard Project for Asian and International Relations (HPAIR) 2024", place:"Bangkok · Thailand", role:"Selected participant", type:"International Program", year:"2024", summary:"Selected to participate in HPAIR 2024, held in August at Chulalongkorn University, Bangkok." },
  { slug:"ayda", title:"ASEAN Youth for Digital Action (AYDA)", place:"Online · ASEAN", role:"Alumnus", type:"Youth Program", year:"2024", summary:"Participated in an ASEAN-focused initiative through digital skills workshops, mentorship, and online internship opportunities." },
  { slug:"balini-organic", title:"Balini Organic", place:"Online · Myanmar", role:"3-week Online Workplace Intern", type:"Workplace Internship", year:"2024", summary:"Supported a sustainability-focused organic cacao business through SME website development, market research, and social media management." },
];

const leadership = [
  { slug:"sansans-yellow-notebook", title:"Sansan’s Yellow Notebook", role:"Content Creator", description:"A space where I share opportunities, experiences, and insights to inspire young people to learn and grow.", image:null, imageFile:"leadership-yellow-notebook.PNG", posts:[{file:"yellow-notebook-post-08.jpg",label:"Opening"},{file:"yellow-notebook-post-06.jpg",label:"Cover"},{file:"yellow-notebook-post-07.jpg",label:"Journey to Seoul"},{file:"yellow-notebook-post-04.jpg",label:"Arrival in Korea"},{file:"yellow-notebook-post-11.jpg",label:"Day 0"},{file:"yellow-notebook-post-10.jpg",label:"Day 1"},{file:"yellow-notebook-post-02.jpg",label:"Daejeon Food"},{file:"yellow-notebook-post-03.jpg",label:"Day 2"},{file:"yellow-notebook-post-05.jpg",label:"Day 2"},{file:"yellow-notebook-post-16.jpg",label:"Day 3"},{file:"yellow-notebook-post-01.jpg",label:"Day 3"},{file:"yellow-notebook-post-09.jpg",label:"Day 3"},{file:"yellow-notebook-post-14.jpg",label:"Day 4"},{file:"yellow-notebook-post-15.jpg",label:"Day 4"},{file:"yellow-notebook-post-13.jpg",label:"Day 5"}], why:"Helping young people discover meaningful opportunities, useful resources, and lessons they can apply to their own journey.", work:["Research opportunities and youth programs","Create youth-focused digital content","Share clear, accessible information","Turn personal experiences into practical insights"], links:[{label:"Facebook",url:"https://www.facebook.com/share/18aYq9Q5K5/"},{label:"YouTube",url:"https://www.youtube.com/@SanYamin"},{label:"Instagram",url:"https://www.instagram.com/sansan_yellow.notebook/"},{label:"TikTok",url:null,note:"Coming very soon"}] },
  { slug:"aspire-now", title:"Aspire Now", role:"Co-Founder · Head of Graphic Design", description:"A youth-led initiative empowering young people through educational opportunities, skill development, and community engagement.", image:null, imageFile:"leadership-aspire-now.jpg", posts:[{file:"aspire-now-post-01.jpg",label:"Singapore Transport Guide"},{file:"aspire-now-post-02.jpg",label:"AUS Scholarship Webinar"},{file:"aspire-now-post-03.jpg",label:"Singapore Opportunities"},{file:"aspire-now-post-04.jpg",label:"HIIA Future Leaders"},{file:"aspire-now-post-05.jpg",label:"Study in Seoul"},{file:"aspire-now-post-06.jpg",label:"Burnout Signs"},{file:"aspire-now-post-07.jpg",label:"Study in Australia"},{file:"aspire-now-post-08.jpg",label:"New Year 2026"},{file:"aspire-now-post-09.jpg",label:"Study Method Highlight"},{file:"aspire-now-post-10.jpg",label:"LSE Online Courses"},{file:"aspire-now-post-11.jpg",label:"Passive Reading"},{file:"aspire-now-post-12.jpg",label:"Connect Better"},{file:"aspire-now-post-13.jpg",label:"Study in Canada"},{file:"aspire-now-post-14.jpg",label:"Schwarzman Scholars"},{file:"aspire-now-post-15.jpg",label:"Financial Portfolio"}], why:"Helping students discover scholarships, university pathways, and personal development opportunities through accessible and engaging information.", work:["Co-founded and helped develop the youth initiative","Create visual content and manage the graphic design team","Support webinars, opportunity sharing, and youth-focused campaigns"], links:[{label:"Facebook",url:"https://www.facebook.com/profile.php?id=61552851140427"},{label:"Telegram",url:"https://t.me/aspirenow_org"},{label:"Instagram",url:"https://www.instagram.com/aspirenoworg/"}] },
];

const universityActivities = [
  { label:"Treasurer", title:"University Swimming Club", note:"Managed club finances and helped organize university swimming competitions." },
  { label:"Volunteer", title:"University Welcome Event", note:"Welcomed and guided new students at the university’s fresh welcome event." },
  { label:"Flag Bearer", title:"University Sports Event", note:"Represented the student body as a signboard bearer at the opening ceremony." },
  { label:"Volunteer", title:"Tree Planting Program", note:"Took part in the university’s tree planting and campus sustainability activities." },
  { label:"Member", title:"University Music Club", note:"Active member of the university music community." },
  { label:"Member", title:"University Buddhist Association", note:"Active member of the campus Buddhist community." },
];
const universityCards = [
  { title:"Swimming Club", label:"Treasurer", note:"Managed the club’s finances and helped organise university swimming competitions and training sessions.", file:"university-swimming.jpg", anchor:"swimming-club" },
  { title:"Music Club", label:"Member", note:"Active member of the university music community, joining performances and campus events.", file:"university-music.jpg", anchor:"clubs-and-community" },
  { title:"Buddhist Club", label:"Member", note:"Active member of the campus Buddhist community and its activities throughout the year.", file:"university-buddhist.jpg", anchor:"clubs-and-community" },
  { title:"Hackathons & Competitions", label:"Participant", note:"Took part in university hackathons and technical competitions, building and presenting projects with teammates.", file:"university-competitions.jpg" },
  { title:"Teaching Assistant", label:"Academic support", note:"Supported classmates and junior students as a teaching assistant during university courses.", file:"university-teaching.jpg" },
  { title:"Workshops & Volunteering", label:"Volunteer", note:"Joined campus workshops, community programs, and volunteering activities across the university.", file:"university-volunteering.jpg" },
];

const universityFeatures = [
  { slug:"swimming-club", type:"Treasurer", place:"University Swimming Club", title:"University Swimming Club", role:"Treasurer", paragraphs:["Managed the club’s finances and helped organise university swimming competitions and training sessions."], gallery:[{file:"university-swimming-01.jpg"},{file:"university-swimming-02.jpg"},{file:"university-swimming-03.jpg"},{file:"university-swimming-04.jpg"}] },
  { slug:"sports-event", type:"Flag Bearer", place:"University Sports Event", title:"University Sports Event", role:"Signboard bearer", paragraphs:["Represented the student body as a signboard bearer at the opening ceremony of the university sports event."], gallery:[{file:"university-sports-01.jpg"},{file:"university-sports-02.jpg"},{file:"university-sports-03.jpg"},{file:"university-sports-04.jpg"}] },
  { slug:"welcome-and-tree-planting", type:"Volunteer", place:"Welcome Event & Tree Planting", title:"Welcome Event & Tree Planting", role:"Volunteer", paragraphs:["Welcomed and guided new students at the university’s fresh welcome event.","Took part in the university’s tree planting and campus sustainability activities."], gallery:[{file:"university-service-01.jpg"},{file:"university-service-02.jpg"},{file:"university-service-03.jpg"},{file:"university-service-04.jpg"}] },
  { slug:"clubs-and-community", type:"Member", place:"Music Club & Buddhist Association", title:"Music Club & Buddhist Association", role:"Member", paragraphs:["Active member of the university music community and the campus Buddhist association."], gallery:[{file:"university-clubs-01.jpg"},{file:"university-clubs-02.jpg"},{file:"university-clubs-03.jpg"},{file:"university-clubs-04.jpg"}] },
];

const researchPublications = {
  title:"A Cumulative Chained Risk Metric for Securing FinTech Mini-App Ecosystems",
  status:"Presented at ICAIT 2026",
  area:"Cybersecurity · FinTech",
  event:"ICAIT 2026",
  github:"https://github.com/San-Yamin/mslm-framework",
  date:"5 November 2026",
  summary:"This paper introduces CCRS, a cumulative chained-risk score, and MSLM, a three-layer defense model for FinTech mini-app ecosystems.",
  abstract:"FinTech mini-app ecosystems connect third-party code, platform APIs, and payment services. This research studies how individually manageable weaknesses can combine into higher-impact attack-chain scenarios and proposes a more chain-aware way to prioritize them.",
  approach:"The study models six vulnerability classes across four synthetic attack chains in a controlled OWASP Juice Shop and Python prototype environment. CCRS uses cumulative-complement aggregation, while MSLM applies controls at merchant onboarding, API authorization, and payment integrity layers.",
  findings:"The prototype passed 80 automated tests. Across 1,000 seeded attack trials per chain, MSLM blocked all 4,000 encoded attacks at their expected first enforcement layers and accepted all 4,000 matched legitimate controls. These results apply to the defined synthetic scenarios, not to general production security.",
  gallery:[
    {file:"research-icait-8106.webp", label:"ICAIT 2026 certificate portrait"},
    {file:"research-icait-7989-vertical.webp", label:"ICAIT 2026 conference portrait"},
    {file:"research-icait-7992.webp", label:"ICAIT 2026 conference presentation"},
    {file:"research-icait-presentation-8112.webp", label:"Research presentation at ICAIT 2026"},
    {file:"research-icait-presentation-8083.webp", label:"Research presentation Table of Content"},
    {file:"research-icait-group-01.webp", label:"ICAIT 2026"},
    {file:"research-icait-group-02.webp", label:"ICAIT 2026"},
    {file:"research-icait-venue.webp", label:"ICAIT 2026 venue"},
    {file:"research-icait-certificate-scan.webp", label:"ICAIT 2026 certificate"},
    {file:"research-icait-group-03.webp", label:"ICAIT 2026 group photo"},
    {file:"research-icait-group-04.webp", label:"ICAIT 2026 conference group photo"},
    {file:"research-icait-group-05.webp", label:"ICAIT 2026 student group photo"},
  ],
};

const achievements = [
  { slug:"kbzpay-appcube-hackathon", type:"Hackathon", date:"March 2026", title:"KBZPay × HUAWEI AppCube Hackathon 2026", role:"Best Mini App Award · 2nd Place (1st Runner-Up)", leadershipRole:"Team Leader", description:"Led the development of “EverAfter,” a mini app built using the AppCube platform, during the KBZPay AppCube Mini Apps Hackathon 2026.", gallery:[{file:"achievement-kbzpay-hackathon-01.jpg"},{file:"achievement-kbzpay-hackathon-02.jpg"},{file:"achievement-kbzpay-hackathon-03.jpg"},{file:"achievement-kbzpay-hackathon-04.jpg"}], links:[{label:"View the project",url:"/files/everafter-mini-app.pdf"},{label:"Watch the storytelling video",url:"/files/everafter-storytelling.mp4"}] },
  { slug:"youth-entrepreneurship-program", type:"Program", date:"May 2024", title:"Youth Entrepreneurship Program (YEP)", organization:"American Center Yangon", role:"Second Prize · Pitch Deck Competition", description:"My team, AcetaminoTech, won second prize for our pitch for BusK Rangoon, a proposed app that would help Yangon commuters plan bus routes and get real-time arrival updates.", homeImageFile:"achievement-youth-entrepreneurship-03.jpg", gallery:[{file:"achievement-youth-entrepreneurship-01.jpg"},{file:"achievement-youth-entrepreneurship-02.jpg"},{file:"achievement-youth-entrepreneurship-03.jpg"},{file:"achievement-youth-entrepreneurship-04.jpg"}], links:[{label:"View the BusK pitch deck",url:"/files/busk-rangoon-pitch-deck.pdf"}] },
  { slug:"unesco-youth-hackathon", type:"Program", date:"October 2025", title:"UNESCO Global Youth Hackathon 2025", organization:"UNESCO", role:"CyberBuddy Team · TriX", details:[{label:"Organizer",value:"UNESCO"},{label:"Team",value:"TriX · CyberBuddy"},{label:"Project",value:"Developed CyberBuddy, a youth-focused media and information literacy solution promoting online safety and digital awareness."},{label:"Theme",value:"“Youth Leading the Way — Building MIL Solutions for Impact.”"},{label:"Experience",value:"Strengthened research, user-centered design, teamwork, and pitching skills while presenting ideas to an international audience."}], gallery:[{file:"achievement-unesco-hackathon-poster.png"},{file:"achievement-unesco-cyberbuddy-cover.jpg"},{file:"achievement-unesco-cyberbuddy-introduction.jpg"},{file:"achievement-unesco-cyberbuddy-problems.jpg"},{file:"achievement-unesco-cyberbuddy-solutions.jpg"},{file:"achievement-unesco-hackathon-01.jpg"}], links:[{label:"Watch the project video",url:"https://youtu.be/f7SzWMQrfxo?si=_mbzOiN0P0REaIlh"},{label:"View the LinkedIn post",url:"https://lnkd.in/p/gaUQt-s2"},{label:"Global Youth Hackathon page",url:"https://www.unesco.org/en/weeks/media-information-literacy/youth-hackathon-2025"}] },
  { slug:"green-talent-generation-hackathon", type:"Program", date:"July 2024", title:"Southeast Asia EcoHack 2024", organization:"Green Talent Generation", role:"Participant", details:[{label:"Organizer",value:"Green Talent Generation · YSEALI Seeds project"},{label:"Program",value:"Southeast Asia EcoHack 2024 — a virtual environmental hackathon held on 6–7 July 2024"},{label:"Focus",value:"Young innovators proposed solutions to Southeast Asia’s environmental challenges"},{label:"Conference",value:"Southeast Asia Eco Conference 2024 · Bangkok, Thailand"},{label:"Role",value:"Participant"}], gallery:[{file:"achievement-ecohack-cover.jpg"},{file:"achievement-ecohack-overview.jpg"},{file:"achievement-ecohack-introduction.jpg"},{file:"achievement-ecohack-features.jpg"},{file:"achievement-ecohack-audience.jpg"},{file:"achievement-green-talent-01.jpg"}], links:[{label:"View the project",url:"/files/ecohack-zephyrai-presentation.pdf"}] },
  { slug:"myanmar-cyber-security-challenge-2026", type:"Program", date:"29 August 2026", title:"Myanmar Cyber Security Challenge 2026", details:[{label:"Location",value:"Nay Pyi Taw, Myanmar"},{label:"Organizer",value:"Organized by the Ministry of Digital Development and Communications."},{label:"Role",value:"Participated as a player and received a Certificate of Appreciation."}], gallery:[{file:"achievement-mcsc-2026-01.webp"},{file:"achievement-mcsc-2026-03.webp"},{file:"achievement-mcsc-2026-02.webp"},{file:"certificate-myanmar-cyber-security-challenge-2026.webp"}] },
];

const certificates = [
  { id:"myanmar-cyber-security-challenge-2026", category:"Competition", date:"29 August 2026", title:"Myanmar Cyber Security Challenge 2026", organization:"Ministry of Digital Development and Communications", imageFile:"certificate-myanmar-cyber-security-challenge-2026.webp", role:"Certificate of Appreciation · Player" },
  { id:"ai-career-readiness-training", category:"Program", date:"11 November 2026", title:"AI Career Readiness Training", organization:"ASEAN Foundation · LinkedIn", imageFile:"certificate-ai-career-readiness.webp", role:"Certificate of Completion" },
  { id:"asean-data-science-explorers", category:"Program", date:"2026", title:"ASEAN Data Science Explorers 2026 Competition", organization:"SAP · ASEAN Foundation", imageFile:"certificate-asean-data-science-explorers.webp", role:"Certificate of Participation" },
  { id:"geoai-bootcamp-1", category:"Program", date:"7 to 9 July 2026", title:"ASEAN GeoAI Fusion 2026 · Bootcamp 1: Foundation Track", organization:"Malaysian Communications and Multimedia Commission (MCMC)", imageFile:"certificate-asean-geoai-bootcamp-1.webp", role:"Certificate of Participation" },
  { id:"geoai-bootcamp-2", category:"Program", date:"21 to 23 July 2026", title:"ASEAN GeoAI Fusion 2026 · Bootcamp 2: Advance Track", organization:"Malaysian Communications and Multimedia Commission (MCMC)", imageFile:"certificate-asean-geoai-bootcamp-2.webp", role:"Certificate of Participation" },
  { id:"geoai-explorer", category:"Program", date:"22 September 2026", title:"Certificate of GeoAI Explorer", organization:"GAIEx · Universiti Malaya-Wales", imageFile:"certificate-geoai-explorer.webp", role:"ASEAN GeoAI Fusion 2026" },
  { id:"ccna-switching-routing-wireless", category:"Course", date:"31 December 2025", title:"CCNA: Switching, Routing, and Wireless Essentials", organization:"University of Computer Studies Yangon", imageFile:"certificate-ccna-switching-routing-wireless.webp", role:"Cisco Networking Academy" },
  { id:"cybersecurity-essentials", category:"Course", date:"2 December 2025", title:"Cybersecurity Essentials", organization:"University of Information Technology (UIT)", imageFile:"certificate-cybersecurity-essentials.webp", role:"Cisco Networking Academy" },
  { id:"junior-cybersecurity-analyst", category:"Course", date:"16 September 2025", title:"Junior Cybersecurity Analyst Career Path Exam", organization:"Nikoye Net Academy", imageFile:"certificate-junior-cybersecurity-analyst.webp", role:"Cisco Networking Academy" },
  { id:"ui-ux-essential-course", category:"Course", date:"Batch 3", title:"UI/UX Essential Course", organization:"MM Project", imageFile:"certificate-ui-ux-essential-course.webp", role:"Certificate of Completion" },
  { id:"unesco", category:"Program", date:"October 2025", title:"Certificate of Participation - UNESCO Global Youth Hackathon 2025", organization:"UNESCO", imageFile:"achievement-unesco-hackathon-01.jpg", role:"Certificate of Participation" },
  { id:"green-talent", category:"Hackathon", date:"July 2024", title:"Certificate of Participation - Green Talent Generation Hackathon", organization:"Green Talent Generation", imageFile:"achievement-green-talent-01.jpg", role:"Thailand · Sustainability" },
];
if("scrollRestoration" in history) history.scrollRestoration="manual";

function navigateTo(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top:0, left:0, behavior:"instant" });
}

function scrollToSection(target, offset = 70) {
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { window.scrollTo({ top, behavior:"instant" }); return; }
  const root = document.documentElement;
  const prevBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  const startY = window.scrollY;
  const distance = top - startY;
  if (Math.abs(distance) < 2) { root.style.scrollBehavior = prevBehavior; return; }
  const duration = 400;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  let start;
  const step = (now) => {
    if (start === undefined) start = now;
    const progress = Math.min((now - start) / duration, 1);
    window.scrollTo(0, startY + distance * ease(progress));
    if (progress < 1) requestAnimationFrame(step);
    else root.style.scrollBehavior = prevBehavior;
  };
  requestAnimationFrame(step);
}

function ExternalArrow() {
  return <svg className="ext-arrow" viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M3 9 9 3" /><path d="M4.6 3H9v4.4" /></svg>;
}

function ImageSlot({ src, file, alt, className="" }) {
  const imageSrc = src || (file ? `/images-to-add/${file}` : null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setFailed(false); setLoaded(false); }, [imageSrc]);
  useEffect(() => {
    if (!imageSrc || failed) return;
    const timer = setTimeout(() => setLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, [imageSrc, failed]);
  if (imageSrc && !failed) return <img className={`${className} fade-img${loaded?" is-loaded":""}`} src={imageSrc} alt={alt} loading="lazy" onLoad={()=>setLoaded(true)} onError={()=>setFailed(true)} />;
  return <div className={`image-slot ${className}`} role="img" aria-label={`Image placeholder for ${alt}`}><span>ADD PHOTO</span><strong>{file}</strong><small>public/images-to-add/</small></div>;
}

function SectionHeader({ eyebrow, title, intro }) {
  return <div className="section-header reveal"><span className="script">{eyebrow}</span><div><h2>{title}</h2>{intro && <p>{intro}</p>}</div></div>;
}

function ArrowLink({ children, onClick, href }) {
  if (href) return <a className="arrow-link" href={href}>{children}<ExternalArrow /></a>;
  return <button className="arrow-link" onClick={onClick}>{children}<span>→</span></button>;
}

function BackToHome() {
  return <button className="page-back" onClick={()=>navigateTo("/")} aria-label="Back to homepage"><span aria-hidden="true">←</span> Back to home</button>;
}

function BackToTop() {
  return <button className="arrow-link back-to-top" type="button" onClick={()=>scrollToSection(document.body, 0)} aria-label="Back to top">Back to top <span aria-hidden="true">↑</span></button>;
}

function ProjectCard({ project, index=0, featured=false, onPreview }) {
  const openProject = (event) => {
    if (onPreview) { const img = event.currentTarget.querySelector("img"); onPreview(project, img ? img.getBoundingClientRect() : null); }
    else navigateTo("/projects");
  };
  return <article className={`project-card${featured?" featured":""}`} role="link" tabIndex="0" aria-label={`View project: ${project.title}`} onClick={openProject} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();openProject(event);}}}><div className={`project-image${project.cardFlush ? " is-flush" : ""}`} style={project.imagePosition || project.cardFit ? {"--img-pos": project.imagePosition || "50% 50%", "--img-fit": project.cardFit || "cover"} : undefined}><ImageSlot src={project.cardImage || project.image} file={project.imageFile} alt={project.title} /><span className="project-number" aria-hidden="true">{String(index + 1).padStart(2,"0")}</span></div><div className="card-body"><div className="meta"><span>{project.category}</span><span>{project.year}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div><span className="project-action" aria-hidden="true"><span className="project-action-icon">→</span></span></div></article>;
}

function PhotoLightbox({ src, alt, title, subtitle, onClose, returnFocusRef }) {
  const closeRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [closing, setClosing] = useState(false);
  const close = () => { if (closing) return; setClosing(true); setTimeout(onClose, 180); };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = "hidden";
    document.body.classList.add("lightbox-open");
    closeRef.current?.focus();
    const onKey = event => { if (event.key === "Escape") close(); };
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("lightbox-open");
      removeEventListener("keydown", onKey);
      (returnFocusRef?.current || previousFocusRef.current)?.focus?.();
    };
  }, []);

  return <div className={`lightbox${closing ? " closing" : ""}`} role="dialog" aria-modal="true" aria-label={alt} onClick={close}>
    <button className="lightbox-close" ref={closeRef} onClick={event=>{event.stopPropagation();close();}} aria-label="Close photo preview">×</button>
    <figure className="lightbox-figure" onClick={event => event.stopPropagation()}>
      <img src={src} alt={alt} />
      <figcaption className="lightbox-caption"><strong>{title}</strong><span>{subtitle}</span></figcaption>
    </figure>
  </div>;
}

function ProjectLightbox({ project, rect, onClose }) {
  const src = project.image || (project.imageFile ? `/images-to-add/${project.imageFile}` : null);
  const imgRef = useRef(null);
  const closeRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [closing, setClosing] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const close = () => { if (closing) return; setClosing(true); setTimeout(onClose, 180); };

  useEffect(() => {
    const prev = document.body.style.overflow;
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = "hidden";
    document.body.classList.add("lightbox-open");
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") close(); };
    addEventListener("keydown", onKey);
     return () => {
       document.body.style.overflow = prev;
       document.body.classList.remove("lightbox-open");
       removeEventListener("keydown", onKey);
       previousFocusRef.current?.focus?.();
     };
   }, []);

  useLayoutEffect(() => {
    const el = imgRef.current;
    if (!el || !rect || !rect.width) return;
    const flip = () => {
      const last = el.getBoundingClientRect();
      if (!last.width) return;
      const sx = rect.width / last.width;
      const sy = rect.height / last.height;
      el.style.transition = "none";
      el.style.transformOrigin = "top left";
      el.style.transform = `translate(${rect.left - last.left}px, ${rect.top - last.top}px) scale(${sx}, ${sy})`;
      el.style.opacity = "0.55";
      requestAnimationFrame(() => {
        el.style.transition = "transform .45s cubic-bezier(.2,.75,.25,1), opacity .3s ease";
        el.style.transform = "none";
        el.style.opacity = "1";
      });
    };
    if (el.complete && el.naturalWidth) flip();
    else el.addEventListener("load", flip, { once: true });
  }, []);

  return (
    <div className={`lightbox${closing ? " closing" : ""}`} role="dialog" aria-modal="true" aria-label={`${project.title} preview`} onClick={close}>
       <button className="lightbox-close" ref={closeRef} onClick={event=>{event.stopPropagation();close();}} aria-label="Close preview">×</button>
      <figure className="lightbox-figure" onClick={event => event.stopPropagation()}>
        {src && !imgFailed
          ? <img ref={imgRef} src={src} alt={project.title} onError={() => setImgFailed(true)} />
          : <div className="image-slot" role="img" aria-label={`Image placeholder for ${project.title}`}><span>ADD PHOTO</span><strong>{project.imageFile || "project image"}</strong><small>public/images-to-add/</small></div>}
        <figcaption className="lightbox-caption">
          <strong>{project.title}</strong>
          <span>{project.category} · {project.year}</span>
          {project.github && (
            <a className="lightbox-github-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} on GitHub`} onClick={e => e.stopPropagation()}>
              View on GitHub <ExternalArrow />
            </a>
          )}
        </figcaption>
      </figure>
    </div>
  );
}

function UniversityCardGrid() {
  const open = () => navigateTo("/university-activities");
  return <div className="university-grid">{universityCards.slice(0,3).map(c=><article className="ua-card" role="link" tabIndex="0" aria-label={`${c.title} — ${c.label}`} onClick={open} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}}} key={c.title}><div className="ua-image"><ImageSlot file={c.file} alt={`${c.title} at the University of Information Technology`} /></div><span className="ua-label">{c.label}</span><h3>{c.title}</h3><p>{c.note}</p></article>)}</div>;
}

function UniversityPage() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const openPhoto = (x, photo, index) => {
    const src = photo.src || (photo.file ? `/images-to-add/${photo.file}` : null);
    if (src) setSelectedPhoto({src, alt:`${x.title} photo ${index + 1}`, title:x.title, subtitle:x.place});
  };
  return <main className="subpage cream university-detail">
    <section className="page-hero red"><div className="section-inner"><BackToHome/><span className="script">Campus life</span><p className="kicker">University of Information Technology · Yangon</p><h1>University activities.</h1><p>Roles, volunteering, and community involvement have shaped my studies at UIT, from managing a club's finances to representing the student body.</p></div></section>
    <div className="experience-showcase">
      {universityFeatures.map((x,i)=><section className={`experience-feature${i % 2 ? " reverse" : ""}`} id={x.slug} key={x.slug}>
        <div className="section-inner">
          <div className="experience-feature-copy reveal"><div className="experience-feature-meta"><span>0{i + 1} · {x.type}</span><span>{x.place}</span></div><h2>{x.title}</h2><p className="experience-role">{x.role}</p>{x.paragraphs.map(p=><p key={p}>{p}</p>)}</div>
          <div className={`experience-gallery reveal${x.slug === "clubs-and-community" ? " portrait-safe-gallery" : ""}`}>
            {x.gallery.map((photo,j)=><figure className={`${j === 0 && x.gallery.length > 1 ? "lead-photo " : ""}${x.slug === "clubs-and-community" && j === x.gallery.length - 1 ? "portrait-safe-photo" : ""}`} key={photo.file} role="button" tabIndex="0" aria-label={`View full size: ${x.title} photo ${j + 1}`} onClick={() => openPhoto(x,photo,j)} onKeyDown={e=>{if(e.key === "Enter" || e.key === " "){e.preventDefault();openPhoto(x,photo,j)}}}><ImageSlot file={photo.file} alt={`${x.title} photo ${j + 1}`} /></figure>)}
          </div>
        </div>
      </section>)}
    </div>
    {selectedPhoto && <PhotoLightbox src={selectedPhoto.src} alt={selectedPhoto.alt} title={selectedPhoto.title} subtitle={selectedPhoto.subtitle} onClose={() => setSelectedPhoto(null)} />}
  </main>;
}

function CertificateGallery({ items, showViewAll = true }) {
  const [selected, setSelected] = useState(null);

  if (!items || items.length === 0) return null;

  return (
    <section className="certificate-compact" aria-label="Certificates">
      <div className="section-inner">
        <div className="certificate-compact-header reveal">
          <div>
            <span className="script">Recognition</span>
            <h2>Certificates</h2>
          </div>
        </div>
        <div className="certificate-compact-grid">
          {items.map((item, i) => (
            <article key={item.id} className="certificate-compact-item reveal-fade" style={{"--rd":`${i*50}ms`}} onClick={() => setSelected(item)} tabIndex="0" role="button" aria-label={`View ${item.title} certificate`} onKeyDown={e => { if(e.key === "Enter" || e.key === " ") { e.preventDefault(); setSelected(item); } }}>
              <div className="certificate-compact-frame">
                <img src={`/images-to-add/${item.imageFile}`} alt={`${item.title} certificate`} loading="lazy" />
              </div>
              <div className="certificate-card-copy">
                <strong>{item.title.replace("Certificate of Participation - ", "")}</strong>
                <span>{item.role}</span>
                <em>{item.organization}</em>
              </div>
            </article>
          ))}
        </div>
        {showViewAll && <button className="certificate-view-all" onClick={() => navigateTo("/certificates")}>View all certificates <span>→</span></button>}
      </div>
      {selected && <PhotoLightbox src={`/images-to-add/${selected.imageFile}`} alt={`${selected.title} certificate full size`} title={selected.title} subtitle={`${selected.organization} · ${selected.date}`} onClose={() => setSelected(null)} />}
    </section>
  );
}

function CertificatesPage() {
  const activeTab = new URLSearchParams(window.location.search).get("tab") || "certificates";
  return <main className="subpage cream certificates-page">
    <section className="page-hero red"><div className="section-inner"><BackToHome/><span className="script">Recognition</span><h1>Certificates.</h1><nav className="achievement-hero-tabs" aria-label="Achievement categories"><a href="/achievements?tab=awards#kbzpay-appcube-hackathon">Awards</a><a href="/achievements?tab=hackathons#kbzpay-appcube-hackathon">Hackathons</a><a href="/achievements?tab=programs#myanmar-cyber-security-challenge-2026">Programs</a><a className={activeTab === "certificates" ? "active" : ""} href="/certificates?tab=certificates" aria-current={activeTab === "certificates" ? "page" : undefined}>Certificates</a></nav></div></section>
     <CertificateGallery items={certificates} showViewAll={false} />
  </main>;
}

function AchievementsPage() {
  const activeTab = new URLSearchParams(window.location.search).get("tab") || "awards";
  const order = activeTab === "programs" ? ["myanmar-cyber-security-challenge-2026"] : activeTab === "awards" ? ["kbzpay-appcube-hackathon", "youth-entrepreneurship-program"] : ["unesco-youth-hackathon", "green-talent-generation-hackathon", "kbzpay-appcube-hackathon", "youth-entrepreneurship-program"];
  const items = order.map(slug => achievements.find(a => a.slug === slug)).filter(Boolean);
  const [photoPreview, setPhotoPreview] = useState(null);
  return <main className="subpage cream achievements-page"><section className="page-hero red"><div className="section-inner"><BackToHome/><span className="script">Selected highlights</span><h1>Achievements.</h1><p>A collection of my achievements in technology, innovation, and leadership.</p><nav className="achievement-hero-tabs" aria-label="Achievement categories"><a className={activeTab === "awards" ? "active" : ""} href="/achievements?tab=awards#kbzpay-appcube-hackathon">Awards</a><a className={activeTab === "hackathons" ? "active" : ""} href="/achievements?tab=hackathons#kbzpay-appcube-hackathon">Hackathons</a><a className={activeTab === "programs" ? "active" : ""} href="/achievements?tab=programs#myanmar-cyber-security-challenge-2026">Programs</a><a className={activeTab === "certificates" ? "active" : ""} href="/certificates?tab=certificates">Certificates</a></nav></div></section><div className="experience-showcase">{items.map((x,i)=>{
     const isFull = x.slug === "youth-entrepreneurship-program" || x.slug === "kbzpay-appcube-hackathon" || x.slug === "unesco-youth-hackathon";
      return <section id={x.slug} className={`experience-feature${i % 2 ? " reverse" : ""}`} key={x.slug}><div className="section-inner"><div className="experience-feature-copy reveal"><div className="experience-feature-meta"><span>0{i + 1} · {x.type}</span><span>{x.date}</span></div><h2>{x.title}</h2>{x.details ? <ul className="achievement-detail-points">{x.details.map(fact=><li key={fact.label}>{fact.value}</li>)}</ul> : <ul className="achievement-detail-points">{x.organization && <li>{x.organization}</li>}<li>{x.role}</li>{x.leadershipRole && <li>{x.leadershipRole}</li>}{isFull && x.description && <li>{x.description}</li>}</ul>}{x.links && <div className="achievement-detail-links">{x.links.map(link=><a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label}<ExternalArrow /></a>)}</div>}</div><div className={`experience-gallery reveal${x.gallery.length === 1 ? " single" : ""}`}>{x.gallery.map((photo,j)=>{const photoSrc = photo.src || (photo.file ? `/images-to-add/${photo.file}` : null); const openPhoto = () => photoSrc && setPhotoPreview({src:photoSrc, alt:`${x.title} photo ${j + 1}`, title:x.title, subtitle:`${x.type} · ${x.date}`}); return <figure className={j === 0 && x.gallery.length > 1 && isFull ? "lead-photo" : ""} key={photo.src || photo.file} role={photoSrc ? "button" : undefined} tabIndex={photoSrc ? 0 : undefined} onClick={openPhoto} onKeyDown={event => {if(photoSrc && (event.key === "Enter" || event.key === " ")){event.preventDefault();openPhoto();}}}><ImageSlot src={photo.src} file={photo.file} alt={`${x.title} photo ${j + 1}`} /></figure>})}</div></div></section>
    })}</div><div id="certificates"><CertificateGallery items={[...certificates.slice(0, 3), certificates.find(item => item.id === "unesco")].filter(Boolean)} /></div>{photoPreview && <PhotoLightbox {...photoPreview} onClose={() => setPhotoPreview(null)} />}</main>;
}

function ExchangeCard({ item, index }) {
  const openExperience = () => navigateTo("/international-experiences");
  return <article className="exchange-card featured" role="link" tabIndex="0" aria-label={`View ${item.title}`} onClick={openExperience} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();openExperience();}}}><div className="exchange-image"><ImageSlot src={item.image} file={item.imageFile} alt={item.title} /><span className="exchange-number">0{index + 1}</span></div><div className="card-body"><div className="meta"><span>{item.place}</span><span>{item.year}</span></div><h3>{item.title}</h3><p className="role">{item.role}</p><span className="exchange-mark">{item.type}</span></div></article>;
}

function Header({ path, menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(path === "/" ? "home" : path.startsWith("/leadership/") ? "leadership" : path === "/international-experiences" ? "international" : path === "/achievements" || path === "/certificates" ? "achievements" : path === "/projects" ? "projects" : "");
  const sectionNavigationLock = useRef(false);
  const pendingSection = useRef(null);
  const navRef = useRef(null);
  const [activeIndicator, setActiveIndicator] = useState(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (path === "/") { setActiveSection(pendingSection.current || "home"); return; }
    setActiveSection(path.startsWith("/leadership/") ? "leadership" : path === "/international-experiences" ? "international" : path === "/achievements" || path === "/certificates" ? "achievements" : path === "/projects" ? "projects" : "");
  }, [path]);
  useLayoutEffect(() => {
    if (!activeSection || !navRef.current) {
      setActiveIndicator(null);
      return;
    }
    const updateIndicator = () => {
      const activeButton = navRef.current?.querySelector(`[data-nav-key="${activeSection}"]`);
      if (!activeButton || !navRef.current) return;
      const navBox = navRef.current.getBoundingClientRect();
      const buttonBox = activeButton.getBoundingClientRect();
      setActiveIndicator({
        left: buttonBox.left - navBox.left - 9,
        top: buttonBox.top - navBox.top - 4,
        width: buttonBox.width + 18,
        height: buttonBox.height + 8,
      });
    };
    updateIndicator();
    addEventListener("resize", updateIndicator);
    const resizeObserver = new ResizeObserver(updateIndicator);
    resizeObserver.observe(navRef.current);
    document.fonts?.ready.then(updateIndicator);
    return () => {
      removeEventListener("resize", updateIndicator);
      resizeObserver.disconnect();
    };
  }, [path, activeSection, menuOpen]);
  useEffect(() => {
    if (path !== "/") return;
    const sections = [
      ["home", "top"],
      ["leadership", "leadership"],
      ["international", "international"],
      ["achievements", "achievements"],
      ["projects", "projects"],
      ["experience", "experience"],
      ["experience", "university"],
      ["contact", "contact"],
    ];
    const updateFromScroll = () => {
      if (sectionNavigationLock.current) return;
      const marker = window.scrollY + 150;
      let current = "home";
      sections.forEach(([key, id]) => {
        const section = document.getElementById(id);
        const sectionTop = section ? section.getBoundingClientRect().top + window.scrollY : Infinity;
        if (sectionTop <= marker) current = key;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) current = "contact";
      setActiveSection(current);
    };
    updateFromScroll();
    addEventListener("scroll", updateFromScroll, { passive: true });
    return () => removeEventListener("scroll", updateFromScroll);
  }, [path]);
  const go = (target) => {
    const sectionKey = target.replace("#", "");
    sectionNavigationLock.current = true;
    pendingSection.current = sectionKey;
    setActiveSection(sectionKey);
    const finishNavigation = () => {
      sectionNavigationLock.current = false;
      pendingSection.current = null;
      setActiveSection(sectionKey);
    };
    if (location.pathname !== "/") {
      navigateTo("/");
      setTimeout(() => {
        scrollToSection(target);
        setTimeout(finishNavigation, 480);
      }, 60);
    } else {
      scrollToSection(target);
      setTimeout(finishNavigation, 480);
    }
    setMenuOpen(false);
  };
  const navItem = (key, label, onClick) => {
    const isHomepageScroll = path === "/" && activeSection === key;
    const isInsidePage = path !== "/" && activeSection === key;
    return <button data-nav-key={key} className={isInsidePage ? "active" : isHomepageScroll ? "home-scroll-active" : ""} aria-current={activeSection === key ? "page" : undefined} onClick={onClick}>{label}</button>;
  };
  return <header className={`nav-wrap${scrolled?" scrolled":""}`}><button className="monogram" onClick={()=>navigateTo("/")} aria-label="San Yamin home">SY<span>®</span></button><nav ref={navRef} className={menuOpen?"nav-links open":"nav-links"} aria-label="Main navigation">{activeIndicator && <span className={`nav-active-indicator${path === "/" ? " home-indicator" : ""}`} aria-hidden="true" style={{left:activeIndicator.left,top:activeIndicator.top,width:activeIndicator.width,height:activeIndicator.height}}/>}{navItem("home","Home",()=>navigateTo("/"))}{navItem("leadership","Leadership",()=>go("#leadership"))}{navItem("international","International",()=>navigateTo("/international-experiences"))}{navItem("achievements","Achievements",()=>navigateTo("/achievements"))}{navItem("projects","Projects",()=>navigateTo("/projects"))}{navItem("experience","Experience",()=>go("#experience"))}{navItem("contact","Contact",()=>go("#contact"))}</nav><button className="menu" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}><span/><span/></button></header>;
}

function Home() {
  const [preview, setPreview] = useState(null);
  const [researchPreview, setResearchPreview] = useState(null);
  const openAchievement = () => navigateTo("/achievements");
  const featuredAchievements = achievements.slice(0, 2);
  return <main className="home-page">
    <section id="top" className="hero"><div className="hero-copy"><div className="hero-focus hero-focus-top" aria-label="Focus areas">{["Cybersecurity","AI & ML","Digital Trust","Social Impact","Global Collaboration"].map(item=><span key={item}>{item}</span>)}</div><h1>San<br/>Yamin<span>.</span></h1><p className="intro">I’m San Yamin from Myanmar, working at the intersection of cybersecurity, AI, digital trust, and youth empowerment. As a cybersecurity student, researcher, content creator, and tech builder, I combine technical problem-solving with visual storytelling to make technology safer, more responsible, and more accessible. Through research, technical projects, Aspire Now, and SanSan’s Yellow Notebook, I share opportunities and experiences while building digital solutions that can create meaningful impact for young people and communities.</p><div className="hero-links"><a className="text-link" href="https://www.linkedin.com/in/san-yamin-18b781307" target="_blank" rel="noreferrer">LinkedIn <ExternalArrow /></a><a className="text-link" href="https://github.com/San-Yamin" target="_blank" rel="noreferrer">GitHub <ExternalArrow /></a><a className="text-link" href="/images-to-add/CV_San_Yamin.pdf" download>Download CV <ExternalArrow /></a></div></div><div className="hero-visual-wrap"><span className="hero-word" aria-hidden="true">Portfolio</span><figure className="hero-visual"><div className="hero-image-frame"><picture><source type="image/webp" srcSet="/assets/portrait-hero.webp"/><img src="/assets/portrait-hero.jpg" alt="San Yamin" fetchPriority="high" decoding="async"/></picture></div><figcaption className="portrait-label">Yangon, Myanmar</figcaption></figure></div></section>

      <section className="section cream education education-editorial"><div className="section-inner education-editorial-layout"><div className="education-accent" aria-hidden="true"><span className="script">Education<br/>&amp; Research</span><span className="education-divider"/><strong>UIT</strong><img className="education-building" src="/images-to-add/uit-building-lineart.svg" alt="" /></div><div className="education-main"><div className="education-details"><span className="label">Current education</span><h2>University of<span className="education-mobile-break"><br /></span> Information Technology <a className="education-site-link" href="https://uit.edu.mm/" target="_blank" rel="noreferrer" aria-label="Visit the University of Information Technology website"><ExternalArrow /></a></h2><p className="education-location">Yangon, Myanmar</p><div className="education-meta"><p><strong>B.C.Tech in Computer Technology</strong></p><p>Specialization: <strong>Cybersecurity</strong></p><time>2022 — Present</time></div><div className="academic-focus"><span className="label">Academic Focus</span><p>Cybersecurity · Artificial Intelligence · Information Systems · Software Development</p></div></div><div id="research" className="research-embedded"><h3>Research &amp; Publications</h3><div className="research-embedded-entry"><div className="research-embedded-copy"><span className="research-embedded-label">Conference paper · ICAIT 2026</span><h4>{researchPublications.title}</h4><button className="research-text-link" type="button" onClick={()=>navigateTo("/research")}>View research <ExternalArrow /></button></div></div></div></div></div></section>

      <section id="leadership" className="section red"><div className="section-inner"><SectionHeader eyebrow="People & impact" title="Leadership & Community"/><div className="leadership-grid">{leadership.map(item=><article className="leadership-card" key={item.slug}><ImageSlot file={item.imageFile} alt={item.title}/><div className="card-body"><span className="label">{item.role}</span><h3>{item.title}</h3><p>{item.description}</p><ArrowLink onClick={()=>navigateTo(`/leadership/${item.slug}`)}>Discover More</ArrowLink></div></article>)}</div></div></section>

      <section id="international" className="section cream international-section"><div className="section-inner"><SectionHeader eyebrow="Across borders" title="International experiences"/><div className="card-grid">{exchanges.slice(0,3).map((x,i)=><ExchangeCard item={x} index={i} key={x.title}/>)}</div><ArrowLink onClick={()=>navigateTo("/international-experiences")}>View experiences</ArrowLink></div></section>

      <section id="achievements" className="section red achievement"><div className="section-inner"><SectionHeader eyebrow="Selected highlights" title="Achievements"/><div className="achievement-home-grid">{featuredAchievements.map((a,i)=><article className={`achievement-home-card${i === 0 ? " featured" : ""}`} role="link" tabIndex="0" aria-label={`View ${a.title}`} onClick={openAchievement} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();openAchievement();}}} key={a.slug}><div className="achievement-home-meta"><span>0{i + 1}</span><time>{a.date}</time></div><div className="achievement-home-copy"><h3>{a.title}</h3><p className="role">{a.role}</p>{a.leadershipRole && <p className="achievement-home-highlight">{a.leadershipRole}</p>}{a.organization && <p className="achievement-home-highlight">{a.organization}</p>}</div><div className="achievement-home-image"><ImageSlot file={a.homeImageFile || a.gallery?.[0]?.file} alt={`${a.title} achievement`} /></div></article>)}</div><ArrowLink onClick={()=>navigateTo("/achievements")}>View all achievements</ArrowLink></div></section>

     <section id="projects" className="section cream"><div className="section-inner"><SectionHeader eyebrow="Selected work" title="Technical projects"/><div className="card-grid">{featuredProjects.map((p,i)=><ProjectCard project={p} index={i} key={p.title} onPreview={(project,rect)=>setPreview({project,rect})}/>)}</div><ArrowLink onClick={()=>navigateTo("/projects")}>View projects</ArrowLink></div></section>

    <section id="experience" className="section dark"><div className="section-inner"><SectionHeader eyebrow="Where I’ve worked" title="Experience"/><div className="experience-list"><article><div><span>01</span><time>Oct — Nov 2025</time></div><div><h3>KBZPay Mini Apps</h3><p className="role">Intern</p></div><p>Supported UAT and whitelist testing, go-live health checks, AppCube workflows, and BRD/FRD, T&amp;C, and FAQ preparation.</p></article><article><div><span>02</span><time>May — Jun 2024</time></div><div><h3>Balini Organic</h3><p className="role">AYDA Workplace Intern</p></div><p>Applied cloud, networking, digital security, databases, and marketing knowledge to support an MSME’s digital growth.</p></article><article><div><span>03</span><time>Three events</time></div><div><h3>JLPT</h3><p className="role">Part-Time Officer · Volunteer</p></div><p>Verified question papers and examinee seat numbers while supporting accurate event logistics.</p></article></div></div></section>

     <section id="university" className="section cream university-section"><div className="section-inner"><SectionHeader eyebrow="Beyond the classroom" title="University Activities"/><UniversityCardGrid /><ArrowLink onClick={()=>navigateTo("/university-activities")}>View university activities</ArrowLink></div></section>

    <footer id="contact" className="section contact dark"><div className="section-inner"><span className="script">Let’s connect</span><div className="contact-row"><div><h2>Let’s build something meaningful.</h2></div><div className="contact-links"><a href="mailto:sanyamin@uit.edu.mm">Email <ExternalArrow /></a><a href="https://www.linkedin.com/in/san-yamin-18b781307" target="_blank" rel="noreferrer">LinkedIn <ExternalArrow /></a></div></div><div className="footer-line"><span>© 2026 San Yamin</span><button onClick={()=>scrollToSection(document.body, 0)}>Back to top ↑</button></div></div></footer>
     {preview && <ProjectLightbox project={preview.project} rect={preview.rect} onClose={()=>setPreview(null)}/>}
     {researchPreview && <PhotoLightbox {...researchPreview} onClose={()=>setResearchPreview(null)} />}
   </main>;
}

function ProjectsPage() {
  const [preview, setPreview] = useState(null);
  return <main className="subpage cream projects-page"><section className="page-hero red"><div className="section-inner"><BackToHome/><span className="script">Selected work</span><p className="kicker">Technical portfolio</p><h1>Projects.</h1><p>A selected collection of projects across cybersecurity, AI, databases, web development, and engineering.</p></div></section><section id="projects" className="section"><div className="section-inner"><div className="card-grid">{projects.map((p,i)=><ProjectCard project={p} index={i} key={p.title} onPreview={(project,rect)=>setPreview({project,rect})}/>)}</div></div></section>{preview && <ProjectLightbox project={preview.project} rect={preview.rect} onClose={()=>setPreview(null)}/>}</main>;
}

function ResearchPage() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const openerRef = useRef(null);
  const closePhoto = () => setSelectedPhoto(null);
  const renderPhoto = (photo,i) => <button className={`research-photo research-photo-${i}`} type="button" key={photo.file} ref={element=>{if(selectedPhoto?.src.endsWith(photo.file)) openerRef.current=element;}} onClick={event=>{openerRef.current=event.currentTarget;setSelectedPhoto({src:`/images-to-add/${photo.file}`,alt:photo.label,title:"ICAIT 2026",subtitle:researchPublications.date})}} aria-label={`Open ${photo.label} full size`}><ImageSlot file={photo.file} alt={photo.label}/></button>;
  return <main className="subpage cream research-page"><section className="page-hero red"><div className="section-inner"><BackToHome/><span className="script">Research &amp; Publications</span><h1>Research.</h1><p>Exploring cybersecurity, artificial intelligence, digital trust, and secure technology through applied research.</p></div></section><section className="section research-detail"><div className="section-inner"><div className="research-detail-heading"><span className="label">01 · {researchPublications.status}</span><h2>{researchPublications.title}<a className="research-title-link" href={researchPublications.github} target="_blank" rel="noreferrer" aria-label="Open the MSLM Framework repository on GitHub"><ExternalArrow /></a></h2><p>{researchPublications.summary}</p></div><div className="research-detail-meta"><span>{researchPublications.area}</span><span>{researchPublications.event}</span><time>{researchPublications.date}</time></div><div className="research-detail-story"><article><span className="label">Overview</span><p>{researchPublications.abstract}</p></article><article><span className="label">Approach</span><p>{researchPublications.approach}</p></article><article><span className="label">Current findings</span><p>{researchPublications.findings}</p></article></div><div className="research-detail-gallery">{researchPublications.gallery.map((photo,i)=>renderPhoto(photo,i))}</div></div></section>{selectedPhoto&&<PhotoLightbox {...selectedPhoto} returnFocusRef={openerRef} onClose={closePhoto}/>}</main>;
}

function ExchangesPage() {
  const featuredExperiences = exchanges.filter((x) => x.gallery);
  const additionalExperiences = exchanges.filter((x) => !x.gallery);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const openPhoto = (x, photo, index) => {
    const src = photo.src || (photo.file ? `/images-to-add/${photo.file}` : null);
    if (src) setSelectedPhoto({src, alt:`${x.title} photo ${index + 1}`, title:x.title, subtitle:`${x.place} · ${x.year}`});
  };

  return <main className="subpage cream experiences-page">
    <section className="page-hero red">
      <div className="section-inner">
        <BackToHome />
        <span className="script">Across borders</span>
        <h1>International experiences.</h1>
        <p>A collection of international experiences in cross-cultural exchange, technology, leadership, and representing Myanmar.</p>
      </div>
    </section>
    <div className="experience-showcase">
      {featuredExperiences.map((x, i) => <section id={x.slug} className={`experience-feature${i % 2 ? " reverse" : ""}`} key={x.slug}>
        <div className="section-inner">
          <div className="experience-feature-copy reveal">
            <div className="experience-feature-meta">
              <span>0{i + 1} · {x.type}</span>
              <span>{x.place} · {x.year}</span>
            </div>
            <h2>{x.title}</h2>
            <p className="experience-role">
              {x.slug === "jenesys"
                ? "Fully Funded | One of 7 Myanmar Representatives"
                : x.slug === "rok-mekong"
                  ? "Fully Funded | One of 5 Myanmar Delegates"
                  : x.slug === "aaylf"
                    ? "Fully Funded | One of 3 Myanmar Delegates"
                    : x.role}
            </p>
            {x.slug === "jenesys" ? <>
              <p>A fully funded Japan–ASEAN youth exchange program under Japan’s Ministry of Foreign Affairs, bringing university students together to deepen mutual understanding, discuss regional challenges, and strengthen future friendship and cooperation.</p>
              <p>Represented Myanmar through discussions, workshops, university visits, collaborative activities, and cultural exchange with students from ASEAN countries and Japan.</p>
            </> : x.slug === "rok-mekong" ? <>
              <p>A fully funded Korea–Mekong youth exchange program connecting university students from Korea and the five Mekong countries through regional cooperation, discussions, and cross-cultural exchange.</p>
              <p>Represented Myanmar through expert lectures, institutional visits, group discussions, presentations, and cultural exchange in Korea.</p>
            </> : x.slug === "aaylf" ? <>
              <p>A regional leadership forum connecting young leaders from ASEAN and Australia to strengthen collaboration, cultural exchange, and future networks.</p>
              <p>Represented Myanmar in AAYLF 2024: “InnovASEAN: Shaping Tomorrow’s Tech Leaders,” engaging in discussions, networking, and cross-cultural activities focused on technology and regional cooperation.</p>
            </> : <p>{x.summary}</p>}
          </div>
          <div className="experience-gallery reveal">
            {x.gallery.map((photo, j) => <figure className={j === 0 && x.gallery.length > 1 ? "lead-photo" : ""} key={photo.src || photo.file} role="button" tabIndex="0" aria-label={`View full size: ${x.title} photo ${j + 1}`} onClick={() => openPhoto(x, photo, j)} onKeyDown={event => { if(event.key === "Enter" || event.key === " "){event.preventDefault();openPhoto(x, photo, j);}}}>
              <ImageSlot src={photo.src} file={photo.file} alt={`${x.title} photo ${j + 1}`} />
            </figure>)}
          </div>
        </div>
      </section>)}
    </div>
    <section className="exchange-additional" aria-labelledby="additional-experiences-title">
      <div className="section-inner">
        <div className="exchange-additional-heading">
          <span className="script">More connections</span>
          <h2 id="additional-experiences-title">Additional programs</h2>
        </div>
        <div className="exchange-additional-grid">
          {additionalExperiences.map((x, i) => <article className="exchange-additional-card reveal" key={x.slug}>
            <div className="exchange-additional-meta"><span>0{i + 4}</span><span>{x.place} · {x.year}</span></div>
            <h3>{x.title}</h3>
            <p className="exchange-additional-role">{x.role}</p>
            <p>{x.summary}</p>
          </article>)}
        </div>
     </div>
    </section>
    {selectedPhoto && <PhotoLightbox src={selectedPhoto.src} alt={selectedPhoto.alt} title={selectedPhoto.title} subtitle={selectedPhoto.subtitle} onClose={() => setSelectedPhoto(null)} />}
  </main>;
}

function LeadershipPage({ slug }) {
  const item=leadership.find(x=>x.slug===slug);
  if(!item) return <NotFound/>;
  const isNotebook=item.slug==="sansans-yellow-notebook";
  const [selectedPhoto,setSelectedPhoto]=useState(null);
  const showPhoto=(src,alt,title=item.title)=>setSelectedPhoto({src,alt,title,subtitle:item.role});
  return <main className="subpage cream leadership-detail">
    <section className="page-hero red"><div className="section-inner"><BackToHome/><span className="script">Leadership story</span><p className="kicker">{item.role}</p><h1>{item.title}.</h1><p className="leadership-hero-desc">{item.description}</p></div></section>
    <section className="section leadership-overview"><div className="section-inner story-grid">
      <div className="reveal leadership-image-click" role="button" tabIndex="0" aria-label={`View ${item.title} image`} onClick={()=>showPhoto(`/images-to-add/${item.imageFile}`,item.title)} onKeyDown={e=>{if(e.key === "Enter" || e.key === " "){e.preventDefault();showPhoto(`/images-to-add/${item.imageFile}`,item.title)}}}>
        <ImageSlot file={item.imageFile} alt={item.title}/>
        {!item.posts&&<div className="gallery-slots"><ImageSlot file={`${item.slug}-gallery-01.jpg`} alt={`${item.title} gallery 1`}/><ImageSlot file={`${item.slug}-gallery-02.jpg`} alt={`${item.title} gallery 2`}/></div>}
      </div>
      <div className="reveal" style={{"--rd":"100ms"}}><span className="label">Overview</span><h2>Why it matters</h2><p>{item.why}</p><span className="label top-gap">What I do</span><ul>{item.work.map(x=><li key={x}>{x}</li>)}</ul><div className="leadership-socials"><span className="label">Official pages</span>{item.links.map(link=>link.url?<a href={link.url} target="_blank" rel="noreferrer" key={link.label}>{link.label}<ExternalArrow /></a>:<span className="social-soon" key={link.label}>{link.label}<em>{link.note}</em></span>)}</div></div>
    </div></section>
    {item.posts&&<section className="section notebook-preview"><div className="section-inner"><div className="notebook-preview-heading reveal"><div><span className="script">{isNotebook?"From the notebook":"From Aspire Now"}</span><h2>Preview posts</h2></div><p>{isNotebook?"Original content and graphics created and drawn by me for Sansan’s Yellow Notebook.":"As Co-Founder and Head of Graphic Design, I manage the creative team. These highlighted Aspire Now posts were designed and created by me."}</p></div><div className="notebook-post-grid">{item.posts.map((post,i)=><a href={`/images-to-add/${post.file}`} className="notebook-post reveal-fade" style={{"--rd":`${Math.min(i,8)*50}ms`}} key={post.file} aria-label={`Open ${post.label} from ${item.title}`} onClick={e=>{e.preventDefault();showPhoto(`/images-to-add/${post.file}`,`${post.label} — ${item.title}`)}}><ImageSlot file={post.file} alt={`${post.label} — ${item.title}`}/><span>{post.label} <ExternalArrow /></span></a>)}</div></div></section>}
    {selectedPhoto&&<PhotoLightbox src={selectedPhoto.src} alt={selectedPhoto.alt} title={selectedPhoto.title} subtitle={selectedPhoto.subtitle} onClose={()=>setSelectedPhoto(null)}/>} 
  </main>;
}

function NotFound(){ return <main className="subpage cream"><section className="page-hero"><div className="section-inner"><p className="kicker">404</p><h1>Page not found.</h1><ArrowLink onClick={()=>navigateTo("/")}>Return home</ArrowLink></div></section></main>; }

export function App() {
  const [menuOpen,setMenuOpen]=useState(false); const [path,setPath]=useState(location.pathname);
  useEffect(()=>{ const onPop=()=>{setPath(location.pathname);setMenuOpen(false)}; const onKey=e=>e.key==="Escape"&&setMenuOpen(false); addEventListener("popstate",onPop);addEventListener("keydown",onKey);return()=>{removeEventListener("popstate",onPop);removeEventListener("keydown",onKey)}},[]);
  useEffect(()=>{ document.title = "San Yamin"; },[]);
  useEffect(()=>{
    const toTop = () => window.scrollTo({ top:0, left:0, behavior:"instant" });
    toTop();
    const raf = requestAnimationFrame(toTop);
    const anchor = location.hash.slice(1);
    let tries = 0;
    let timer = 0;
    const settle = () => {
      if (!anchor) { toTop(); return; }
      const target = document.getElementById(anchor);
      if (target) {
        const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 84);
        window.scrollTo({ top, left: 0, behavior: "instant" });
        return;
      }
      if (tries++ < 20) timer = setTimeout(settle, 50);
    };
    timer = setTimeout(settle, 60);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); };
  },[path]);
  useEffect(()=>{
    const els=Array.from(document.querySelectorAll(".reveal,.reveal-fade"));
    if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches){els.forEach(el=>el.classList.add("is-visible"));return;}
    const io=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{ if(entry.isIntersecting){ entry.target.classList.add("is-visible"); io.unobserve(entry.target); } });
    },{threshold:0,rootMargin:"0px 0px -40px 0px"});
    els.forEach(el=>{ if(!el.classList.contains("is-visible")) io.observe(el); });
    return ()=>io.disconnect();
  },[path]);
  let page=path==="/"?<Home/>:path==="/projects"?<ProjectsPage/>:path==="/research"?<ResearchPage/>:path==="/international-experiences"?<ExchangesPage/>:path==="/university-activities"?<UniversityPage/>:path==="/achievements"?<AchievementsPage/>:path==="/certificates"?<CertificatesPage/>:path.startsWith("/leadership/")?<LeadershipPage slug={path.split("/").pop()}/>:<NotFound/>;
  const blushEnd = path === "/international-experiences" || path === "/university-activities" || path === "/achievements" || path === "/certificates" || path.startsWith("/leadership/");
  return <><Header path={path} menuOpen={menuOpen} setMenuOpen={setMenuOpen}/><div className="route" key={path}>{page}</div>{path !== "/" && path !== "/achievements" && <div className={`page-end-back-to-top${blushEnd ? " page-end-blush" : ""}`}><div className="section-inner"><BackToTop /></div></div>}</>;
}
