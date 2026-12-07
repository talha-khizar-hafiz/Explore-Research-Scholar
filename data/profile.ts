// All site content lives here, taken from Talha Khizar Hafiz's portfolio text.

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://explore-research-scholar.vercel.app").replace(/\/$/, "");
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const profile = {
  name: "Talha Khizar Hafiz",
  tag: "Academic & Research Portfolio",
  role: "Islamic Studies Researcher · Lecturer",
  location: "Lahore, Pakistan",
  email: "talha.khizar.hafiz@gmail.com",
  phone: "+92-323-4348520",
  phoneHref: "tel:+923234348520",
  arabicMotto: "رَبِّ زِدْنِي عِلْمًا",
  mottoTranslation: "“My Lord, increase me in knowledge.” (Qur’an 20:114)",
  about: [
    "I hold Master of Philosophy degree in Islamic Studies from Government College University, Lahore. My academic work and research interests focus on the study of the Qur’an, religious interpretation, comparative religion, Islamic theology and contemporary religious thought.",
    "I am particularly interested in examining religious texts, understanding different approaches to interpretation and exploring theological and philosophical questions within Islam and other religious traditions. My work also includes undergraduate teaching and the preparation of academic material for students.",
  ],
  contactNote:
    "I welcome academic correspondence, research discussions and opportunities for collaboration in Islamic Studies and related fields.",
};

export const interests = [
  {
    title: "Qur’anic Studies, Hermeneutics and Contemporary Interpretation",
    text: "Study of the Qur’an, its structure, coherence, language and interpretation, with particular attention to the principles of understanding the Qur’anic text and their relevance to contemporary questions.",
  },
  {
    title: "Comparative Religion and Interfaith Studies",
    text: "Comparative study of religious beliefs, scriptures, theological concepts and traditions, particularly Islam and other Semitic religions. This area also includes interreligious understanding and dialogue.",
  },
  {
    title: "Islamic Ethics, Law and Contemporary Social Challenges",
    text: "Study of Islamic ethical and legal principles and their relationship with present-day social, moral and legal questions.",
  },
  {
    title: "Islamic Theology, Philosophy and Contemporary Thought",
    text: "Research into Islamic beliefs, theological debates, philosophical questions and the development of religious thought in historical and contemporary contexts.",
  },
  {
    title: "Digital Islamic Studies and Artificial Intelligence",
    text: "Exploration of digital technologies and artificial intelligence in Islamic research, Qur’anic studies, religious education and the study of Islamic texts.",
  },
];

export const thesis = {
  label: "M.Phil. Research",
  type: "M.Phil. Islamic Studies",
  title: "The Status of Maryam (God be pleased with her) in Semitic Religions",
  institution: "Government College University, Lahore",
  year: "2020",
  summary:
    "My postgraduate research examined the status of Maryam in Judaism, Christianity, and Islam through Qur’anic and Biblical narratives. It explored her religious significance and the ways in which she is presented in Semitic religions.",
};

export const publications = [
  {
    id: "hafiz-shah-2021",
    label: "Published Research Article",
    authors: [
      { family: "Hafiz", given: "Talha Khizar", initials: "T. K.", self: true },
      { family: "Shah", given: "M. S.", initials: "M. S." },
    ],
    year: 2021,
    title: "Refutation of False Allegations upon Sayyidah Maryam (God be pleased with her) by Mirzā Ghulām Ahmad Qādiyānī",
    journal: "Al-Adwā",
    volume: "36",
    issue: "56",
    pages: "27–46",
    url: "https://journal.aladwajournal.com/index.php/aladwa/article/view/458/364",
  },
];

export const writing = {
  label: "Academic Writing & Contributions",
  role: "Contributing Writer",
  since: "September 2021 – Present",
  outlet: "Islamic & Intellectual Studies Magazine (IISM)",
  text: "on subjects related to Islamic Studies, religious thought and contemporary intellectual issues.",
};

export const teaching = {
  intro: "My educational work includes teaching Islamic Studies, Tarjuma-tul-Quran and Pakistan Studies.",
  topicsLead: "The subjects covered in my teaching and academic material include:",
  topics: [
    "Introduction to Qur’anic Studies and Uloom-ul-Qur’an",
    "Seerah and the Life of Prophet Muhammad (peace be upon him)",
    "Introduction to Sunnah and Hadith",
    "Islamic Law and Jurisprudence",
    "Islamic Theology and Fundamentals of Faith",
    "Islamic Culture and Civilization",
    "Islamic Economic, Political and Social Systems",
    "Islam and Science",
    "Islamic History and Contemporary Muslim Societies",
  ],
  closing:
    "I prepare study material in straightforward language, using explanations, relevant references and examples to help students develop an understanding of the subjects.",
};

export const experience = [
  { role: "Lecturer", dates: "July 2025 – Present", org: "Naseem Ijaz Memorial College of Health Sciences, Lahore", current: true },
  { role: "Visiting Instructor", dates: "August 2022 – May 2023", org: "Government College of Technology, Railway Road, Lahore" },
  { role: "High School Teacher", dates: "April 2016 – November 2021", org: "Elite High School, Lahore" },
];

export const education = [
  { degree: "M.Phil. Islamic Studies", year: "2020", school: "Government College University, Lahore" },
  { degree: "M.A. Islamic Studies", year: "2017", school: "University of the Punjab" },
  { degree: "MBA – Human Resource Management", year: "2010", school: "Virtual University of Pakistan" },
  { degree: "Bachelor of Commerce", year: "2007", school: "University of the Punjab" },
];

export const computerSkills = ["Microsoft Office Suite", "Peachtree Complete Accounting Software"];
export const languages = ["Urdu", "English", "Arabic", "German"];

export const sections = [
  { id: "research-interests", label: "Research Interests" },
  { id: "scholarly-work", label: "Research & Scholarly Work" },
  { id: "educational-work", label: "Academic & Educational Work" },
  { id: "experience", label: "Professional Experience" },
  { id: "qualifications", label: "Academic Qualifications" },
  { id: "skills", label: "Additional Skills & Languages" },
  { id: "contact", label: "Contact" },
];

export const nav = [
  { href: "/#research-interests", label: "Research" },
  { href: "/#scholarly-work", label: "Scholarly Work" },
  { href: "/#educational-work", label: "Teaching" },
  { href: "/#experience", label: "Experience" },
  { href: "/#qualifications", label: "Qualifications" },
  { href: "/#contact", label: "Contact" },
  { href: "/publications/", label: "Publications" },
];
