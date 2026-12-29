// EDIT ONLY THIS FILE to change your details. Text in [brackets] must be replaced.
export const me = {
  name: 'Tanu Chauhan',
  title: 'Aspiring Front-End Developer | Fresher | Passionate Learner',
  roles: ['Front-End Developer', 'MCA Student', 'Quick Learner'],
  intro: 'I build responsive websites with React and Tailwind CSS, and I am looking for my first opportunity.',
  location: 'Meerut, India',
  email: 'tanu43615@gmail.com',
  phone: '6398203026',
  linkedin: 'https://www.linkedin.com/in/tanu-chauhan-218b582b3/',
  github: 'https://github.com/Tanuchauhan19',
  resume: '/Tanu_Chauhan_Resume front-end.pdf',   // put resume.pdf inside the public folder
  photo: '/profile.webp',               // put photo.jpg in public, then write '/photo.jpg'
  formKey: 'PASTE_WEB3FORMS_KEY',
  
}

export const about = {
  'Who I am': 'An MCA student with a BCA background who enjoys turning ideas into clean, usable web pages.',
  'Career objective': 'To get an internship or fresher role in front-end development where I can contribute and keep learning.',
  'Strengths and interests': 'Interested in front-end development and learning AWS.',
}

export const skills = {
  'Technical skills': ['HTML', 'CSS', 'JavaScript', 'React', 'API handling', 'Tailwind CSS', 'Bootstrap', 'Basic C'],
  'Soft skills': ['Communication', 'Teamwork', 'Adaptability','Inquisitive'],
  'Tools' : ['Git', 'GitHub', 'VS Code','Vercel','Render'],
}



// Add a new { } block to add a project. Leave demo/code as '' to hide the button.
export const projects = [
  { title: 'Weather App', 
    text: `Developed a **real-time** weather application using **Fetch API, async/await, and geocoding APIs**, featuring **debounced autocomplete search**, dynamic weather-based themes, and **graceful error handling** for a seamless user experience.`,
     tech: [' HTML, CSS, JavaScript, REST APIs'], image: '/weather.webp', demo: 'https://weather-app-beta-jet-30.vercel.app/', code: 'https://github.com/Tanuchauhan19/Weather-App' },
  { title: 'Portfolio Website', text: `Designed and developed a **responsive personal portfolio website**  featuring interactive UI elements,dedicated sections to showcase skills, projects, education, and contact details.`, tech: ['React', 'Tailwind CSS', 'JavaScript'], image: '/portfolio.webp', demo: '', code: '' },
  { title: 'Simon Says Game', text: 'A fun and interactive web-based game that challenges players to repeat a sequence of colors and sounds. Built using HTML, CSS, and JavaScript, it offers an engaging user experience with smooth animations and responsive design', tech: ['HTML','CSS','JavaScript'], image: '/simon.png', demo: 'https://tanuchauhan19.github.io/simongame/', code: 'https://github.com/Tanuchauhan19/simongame/blob/main/index.html' },
]

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'Dewan VS Group of Institutions, Meerut',
    dates: 'Aug 2026 - Present',
    logo: '/dewan-logo.webp',
    about: 'I am pursuing my MCA, where I am continuing to build on my BCA foundation.'
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Dewan VS group of institution',
    dates: 'Aug 2023 - May 2026',
    grade: ' 75.19 %',
    logo: '/dewan-logo.webp', // change if your BCA college is different
    about: `I have completed my Bachelor's degree (BCA) in Computer Applications from Dewan Institute Of Management & Studies, Meerut. During my time at Dewan, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at Dewan Institute has been instrumental in shaping my technical abilities and professional growth.`,
  },
]

// export const experience = [
//   { role: 'Academic and personal projects', company: 'Practical learning', duration: '[Duration]', work: 'Built a weather app, a portfolio website and a college event page.' },
// ]

export const certificates = [
  { title: 'She The Creator: An Exhibition', by: 'Dewan VS group of institution', year: '2024-25', image: '/certificate-2.webp', link: '',text: `Participated in "SHE The Creator" Exhibition, managing exhibition stalls and interacting with visitors, which helped develop my **communication, public speaking, management, and interpersonal skills**, while building confidence and learning to engage with people effectively.` },
  { title: 'The Glitch Summit ', by: 'Dewan VS group of institution', year: '2024-25', image: '/certificate-1.webp', link: '' ,text: `Participated in The Glitch Summit, exploring major cybersecurity breaches across leading global companies, understanding their root causes, attack mechanisms, mitigation strategies, and key lessons to **strengthen future cybersecurity and risk management practices**.`},
]
