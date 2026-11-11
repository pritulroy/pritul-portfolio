// Edit your content here. Components only render what is in this file.

// CONFIRM: your CV and this brief say 2028; an earlier message said 2029. Change it once, here.
export const EXPECTED_GRADUATION = '2028';

export const nav = [
  { id: 'about', label: 'About' }, { id: 'education', label: 'Education' }, { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' }, { id: 'certifications', label: 'Certifications' },
  { id: 'skills', label: 'Skills' }, { id: 'contact', label: 'Contact' },
];

export const profile = {
  name: 'Pritul Roy',
  eyebrow: 'Biochemistry & Biotechnology undergraduate at North South University',
  headline: 'Bioinformatics & Python Developer',
  intro: 'I am building practical skills in biotechnology, computational biology and bioinformatics, using Python and Flask to turn biological ideas into working tools.',
  roles: ['Aspiring Bioinformatician', 'Biotechnology Student', 'Scientific Research Enthusiast'],
};

export const about = {
  paragraphs: [
    'I am a Biochemistry and Biotechnology student at North South University with a strong interest in bioinformatics, computational biology and scientific research.',
    'I build Python and Flask applications for biological sequence analysis, such as GeneFlow, along with web tools like HealthVault. Each project has pushed me to solve problems and to connect code with biological questions.',
    'Alongside my studies I teach Biology and Chemistry and volunteer with Quantum Foundation. Teaching, mentoring and community work have built my leadership and communication skills.',
  ],
  highlights: [
    { label: 'Focus', value: 'Bioinformatics and computational biology' },
    { label: 'Builds with', value: 'Python and Flask' },
    { label: 'Also', value: 'Teaching, mentoring and volunteering' },
  ],
};

export const education = [
  { school: 'North South University', degree: 'B.Sc. in Biochemistry and Biotechnology', place: 'Dhaka, Bangladesh',
    period: `2025 – Expected ${EXPECTED_GRADUATION}`, note: `Expected Graduation: ${EXPECTED_GRADUATION}` },
  { school: 'Hamdard Public College', degree: 'Higher Secondary Certificate (HSC)', place: 'Bangladesh', period: '2024' },
];

// Screenshots load automatically from public/images/projects/<slug>.png (also .jpg, .jpeg, .webp).
// Leave image: null. Only set image to a path if you want a custom file name.
// demo: add a URL only when a real deployed link exists. null = no button.
export const projects = [
  { title: 'GeneFlow: DNA, RNA & Protein Analysis Tool', slug: 'geneflow', image: null, date: 'Jul 2026 – Present', featured: true, demo: 'https://geneflow-v5-2.onrender.com/',
    description: 'A Flask-based bioinformatics web application for DNA sequence analysis, RNA transcription, protein translation, ORF detection, mutation analysis, restriction enzyme identification and codon usage visualization, with FASTA input and PDF/TXT report export.',
    tags: ['Python', 'Flask', 'FASTA', 'PDF & TXT reports'] },
  { title: 'HealthVault: Emergency Health Profile & QR Access System', slug: 'healthvault', image: null, date: 'Oct 2026', featured: true,
    demo: 'https://healthvault-26jg.onrender.com/',
    description: 'A Flask web application for managing emergency health profiles, with user registration, authentication and QR-code links that give quick, login-free access to critical emergency information.',
    tags: ['Python', 'Flask', 'Authentication', 'QR codes'] },
  { title: 'LifeMetrics: BMI, Age & Life Statistics Web Application', slug: 'lifemetrics', image: null, date: 'Oct 2026', demo: 'https://pritulroy.github.io/lifemetrics/',
    description: 'A responsive, privacy-focused web application for BMI, age and life-statistics calculations.',
    tags: ['HTML', 'CSS'] },
  { title: 'DNA Sequence Analyzer', slug: 'dna-analyzer', image: null, date: 'Jun 2026', demo: null,
    description: 'An earlier version of GeneFlow: a Python and Flask web application that validates DNA input, calculates nucleotide composition and GC content, and generates RNA transcripts and reverse complements.',
    tags: ['Python', 'Flask'] },
  { title: 'Hotel Management System (Python Console Project)', slug: 'hotel-management', image: null, date: 'Console app, later a Flask web version', demo: 'https://hotelmanagementsysweb.onrender.com/',
    description: 'A Python console application for room booking, checkout and billing with room classification, later extended with a Flask web version.',
    tags: ['Python', 'Console application', 'Flask web version'] },
  { title: 'Modern Python GUI Calculator (Tkinter)', slug: 'gui-calculator', image: null, date: 'Desktop app', demo: null,
    description: 'A modern desktop calculator built with Python and Tkinter, with arithmetic operations, real-time calculation and error handling.',
    tags: ['Python', 'Tkinter'] },
];

export const experience = [
  { title: 'Private Tutor (Biology & Chemistry)', org: 'Private Tutoring', meta: 'Self-employed, Dhaka, Hybrid', period: 'Aug 2024 – Present',
    description: 'Teaching SSC-level and HSC Biology and Chemistry to students in Bangla and English curricula, with tailored lesson plans and learning materials.' },
   { title: 'Educational Content Creator & Instructor', org: 'YouTube', meta: 'Self-employed', period: 'Sep 2026 – Present',
    description: 'Producing educational science content and instructional materials for online learners.',
    link: { label: 'EduHub channel', href: 'https://www.youtube.com/@pr.pritul' } },
  { title: 'Volunteer, Blood Donation Program', org: 'Quantum Foundation', meta: 'Volunteer, Dhaka', period: 'Mar 2022 – Present',
    description: 'Supporting blood donation drives, community programs and social welfare initiatives.' },
  { title: 'Quantier', org: 'Quantum Foundation', meta: 'Volunteer, Dhaka', period: 'Nov 2021 – Present',
    description: 'Volunteering in community service programs, taking part in blood donation drives and supporting educational and social initiatives, with hands-on experience organizing and coordinating social activities.' },
  { title: 'Campus Ambassador', org: 'Bangladesh Innovation Fair', meta: 'Internship', period: 'Aug 2026 – Nov 2026',
    description: 'Promoting Bangladesh Innovation Fair 2026 on campus and encouraging student participation in the national innovation ecosystem.' },
  { title: 'Biology & Chemistry Mentor', org: 'Educare Coaching Center', meta: 'Part-time, Sonargaon, Hybrid', period: 'Aug 2024 – Aug 2025',
    description: 'Taught Biology and Chemistry and mentored students in exam preparation, preparing lecture notes, quizzes, worksheets and model tests.' },
  { title: 'President, HPC Meditation Society', org: 'Hamdard Public College', meta: 'Leadership', period: 'Nov 2023 – Aug 2024',
    description: 'Led meditation sessions, organized wellness events and promoted mindfulness among students.' },
];

export const certifications = [
  { title: '30 Days of Webinar Participation in Data Analytics', issuer: 'Gobeshona Learning Academy', issued: 'Sep 2026', url: 'https://my-certificates.com/certificates/6ab129512e2cf7eef724f9b7' },
  { title: 'Master ChatGPT', issuer: 'UniAthena', issued: 'Sep 2026', url: 'https://docs.uniathena.com/prod/user_261900098/certificate/261900098_810_1789319516_certificate.pdf' },
  { title: 'Environmental Sustainability Courses', issuer: 'Deloitte', issued: 'Sep 2026' },
  { title: 'Basics of Data Visualization Using Python', issuer: 'UniAthena', issued: 'Jul 2026', url: 'https://docs.uniathena.com/prod/course/certificate/685_1784722601_certificate.jpg' },
  { title: 'Basics of NumPy', issuer: 'UniAthena', issued: 'Jul 2026', url: 'https://docs.uniathena.com/prod/course/certificate/1107_1784723003_certificate.jpg' },
  { title: 'Basics of Python', issuer: 'UniAthena', issued: 'Jul 2026', url: 'https://docs.uniathena.com/prod/course/certificate/323_1784582046_certificate.jpg' },
  { title: 'Quantum Method Course for Mind Development and Self Improvement', issuer: 'Quantum Foundation', issued: 'Nov 2022' },
];

export const skills = [
  { group: 'Programming', items: ['Python', 'Python GUI development (Tkinter)'] },
  { group: 'Web Development', items: ['Flask', 'HTML', 'CSS', 'Web application development', 'Deployment on Render'] },
  { group: 'Bioinformatics', items: ['DNA sequence analysis', 'RNA transcription', 'Protein translation', 'ORF detection', 'FASTA processing'] },
  { group: 'Data Analysis', items: ['NumPy (fundamentals)', 'Data visualization with Python (fundamentals)'] },
  { group: 'Professional', items: ['Teaching', 'Mentoring', 'Leadership', 'Communication', 'Public speaking', 'Problem solving'] },
  { group: 'Tools', items: ['Microsoft Excel', 'Microsoft Word', 'Microsoft PowerPoint'] },
];

// Contact cards. icon names live in src/components/Icon.jsx.
export const contact = {
  blurb: 'I am looking for internships and research opportunities in bioinformatics, computational biology and biotechnology. Email is the best way to reach me.',
  location: 'Dhaka, Bangladesh',
  items: [
    { label: 'Email', icon: 'mail', value: 'pritul.roy.253@northsouth.edu', href: 'mailto:pritul.roy.253@northsouth.edu' },
    { label: 'LinkedIn', icon: 'linkedin', value: 'pritul-roy-02740238b', href: 'https://www.linkedin.com/in/pritul-roy-02740238b/', external: true },
    { label: 'GitHub', icon: 'github', value: 'pritulroy', href: 'https://github.com/pritulroy', external: true },
    { label: 'Facebook', icon: 'facebook', value: 'pr.pritul', href: 'https://www.facebook.com/pr.pritul/', external: true },
    { label: 'Instagram', icon: 'instagram', value: 'pr.pritul', href: 'https://www.instagram.com/pr.pritul', external: true },
  ],
};
