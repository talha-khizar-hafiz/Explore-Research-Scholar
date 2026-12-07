// All site content lives here. Private details from the CV (CNIC, passport, date of birth,
// father's name, marital status, street address) are deliberately left out of the public site.

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://explore-research-scholar.vercel.app").replace(/\/$/, "");
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const profile = {
  name: "Talha Khizar Hafiz",
  shortName: "Talha K. Hafiz",
  initials: "TK",
  title: "Lecturer & Research Scholar",
  field: "Islamic Studies",
  location: "Lahore, Pakistan",
  email: "jmatrix2010@gmail.com",
  phone: "+92 323 4348520",
  whatsapp: "https://wa.me/923234348520",
  arabicMotto: "رَبِّ زِدْنِي عِلْمًا",
  mottoTranslation: "“My Lord, increase me in knowledge.” (Qur'an 20:114)",
  intro:
    "Lecturer in Islamic Studies with over seven years of teaching at school and college level, and an M.Phil researcher in comparative religion. I teach Islamiyat, Tarjuma-tul-Quran and Pakistan Studies to BS and Intermediate students, and write on the place of Sayyidah Maryam in the Semitic religions.",
  about: [
    "I am a teacher and researcher based in Lahore, currently a Lecturer at Naseem Ijaz Memorial College of Health Sciences, where I teach Islamiyat, Tarjuma-tul-Quran (translation of the Qur'an) and Pakistan Studies to BS and Intermediate students.",
    "My research grew out of my M.Phil in Islamic Studies at Government College University, Lahore, where I studied the status of Maryam (may God be pleased with her) across the Semitic religions. That work led to a peer-reviewed article in the research journal Al-Adwā (2021).",
    "Across more than seven years in classrooms, from high school to undergraduate level, I have focused on clear lectures, active student engagement and helping learners build both knowledge and sound academic habits.",
  ],
};

export const stats = [
  { value: "7+", label: "Years of teaching" },
  { value: "M.Phil", label: "Islamic Studies, GCU Lahore" },
  { value: "1", label: "Peer-reviewed article" },
  { value: "4", label: "Languages" },
];

export const interests = [
  {
    title: "Comparative Religion",
    text: "The Semitic traditions (Islam, Christianity and Judaism) read side by side, with attention to shared figures and divergent accounts.",
    icon: "compare",
  },
  {
    title: "Maryam in the Abrahamic Traditions",
    text: "The status and portrayal of Sayyidah Maryam (may God be pleased with her) in scripture and scholarship: the focus of my M.Phil thesis.",
    icon: "star",
  },
  {
    title: "Qur'anic Studies & Translation",
    text: "Teaching Tarjuma-tul-Quran: careful translation, context and meaning for undergraduate and intermediate learners.",
    icon: "book",
  },
  {
    title: "Defence of Islamic Doctrine",
    text: "Examining claims made about sacred figures and responding to them through primary sources, as in my Al-Adwā article.",
    icon: "pen",
  },
];

export type Role = {
  role: string;
  subjects?: string;
  org: string;
  place: string;
  start: string; // display text
  end?: string;
  current?: boolean;
  kind: "Teaching" | "Internship";
  points?: string[];
};

export const experience: Role[] = [
  {
    role: "Lecturer",
    subjects: "Islamiyat · Tarjuma-tul-Quran · Pakistan Studies",
    org: "Naseem Ijaz Memorial College of Health Sciences",
    place: "Lahore",
    start: "Jul 2025",
    current: true,
    kind: "Teaching",
    points: [
      "Teach Islamiyat, Tarjuma-tul-Quran and Pakistan Studies to BS and Intermediate students.",
      "Deliver lectures with a focus on student engagement, clear communication and classroom management.",
    ],
  },
  {
    role: "Visiting Instructor",
    subjects: "Islamiyat · Pakistan Studies",
    org: "Government College of Technology, Railway Road",
    place: "Lahore",
    start: "Aug 2022",
    end: "May 2023",
    kind: "Teaching",
    points: ["Taught Islamiyat and Pakistan Studies."],
  },
  {
    role: "High School Teacher",
    org: "Elite High School",
    place: "Lahore",
    start: "Apr 2016",
    end: "Nov 2021",
    kind: "Teaching",
    points: ["Over five years of school teaching across a range of classes."],
  },
  {
    role: "Intern",
    org: "Soneri Bank Limited",
    place: "Lahore",
    start: "Nov 2009",
    end: "Dec 2009",
    kind: "Internship",
  },
];

export const courses = [
  { name: "Islamiyat", level: "BS & Intermediate", arabic: "اسلامیات" },
  { name: "Tarjuma-tul-Quran", level: "BS & Intermediate", arabic: "ترجمۃ القرآن" },
  { name: "Pakistan Studies", level: "BS & Intermediate", arabic: "مطالعہ پاکستان" },
];

export const education = [
  { degree: "M.Phil Islamic Studies", school: "Government College University, Lahore", year: "2020", highlight: true },
  { degree: "M.A. Islamic Studies", school: "University of the Punjab", year: "2017", highlight: true },
  { degree: "MBA (Human Resource Management)", school: "Virtual University of Pakistan", year: "2010" },
  { degree: "Bachelor of Commerce", school: "University of the Punjab", year: "2007" },
  { degree: "Intermediate of Commerce", school: "BISE Lahore", year: "2005" },
  { degree: "Matriculation", school: "BISE Lahore", year: "2003" },
];

export const thesis = {
  type: "M.Phil Thesis",
  title: "The Status of Maryam (God be pleased with her) in Semitic Religions",
  institution: "Government College University, Lahore",
  year: "2020",
  summary:
    "A study of the status of Sayyidah Maryam (may God be pleased with her) across the Semitic religions: Islam, Christianity and Judaism.",
};

export const publications = [
  {
    id: "hafiz-shah-2021",
    type: "Journal article",
    authors: [
      { family: "Hafiz", given: "Talha Khizar", initials: "T. K.", self: true },
      { family: "Shah", given: "M. S.", initials: "M. S." },
    ],
    year: 2021,
    title: "Refutation of False Allegations upon Sayyidah Maryam (God be pleased with her) by Mirzā Ghulām Aḥmad Qādiyānī",
    journal: "Al-Adwā",
    volume: "36",
    issue: "56",
    pages: "27–46",
    url: "https://journal.aladwajournal.com/index.php/aladwa/article/view/458/364",
    summary:
      "Addresses allegations made about Sayyidah Maryam (may God be pleased with her) in the writings of Mirzā Ghulām Aḥmad Qādiyānī and responds to them.",
  },
];

export const languages = ["Urdu", "English", "Arabic", "German"];

export const skills = [
  "Lecture delivery",
  "Student engagement",
  "Classroom management",
  "Academic writing",
  "Research & citation",
  "Microsoft Office Suite",
  "Peachtree Accounting",
];

export const hobbies = ["Reading and writing religious articles", "Cricket", "Football", "Badminton"];

export const nav = [
  { href: "/#about", label: "About" },
  { href: "/#research", label: "Research" },
  { href: "/publications/", label: "Publications" },
  { href: "/#teaching", label: "Teaching" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];
