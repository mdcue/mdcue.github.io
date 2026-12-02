/* ============================================================
   YOUR RESUME CONTENT: edit this file, not index.html.
   Add an item by copying one { ... }, block and changing the text.
   Keep commas between items and keep text inside "quotes".
   Sections with no items (e.g. experience) are hidden automatically,
   and section numbers (01, 02, ...) update on their own.
   ============================================================ */
window.RESUME = {
  first: "Muhammad",
  last: "Musaddiq",
  location: "Karachi, Pakistan",
  status: "Open to software engineering internships",

  profile: "Third-year computer science student who builds and ships desktop software: Wisply, a Windows tray app in Rust and Tauri 2, and Siphon, a Python desktop app and command-line tool that exports web tables to CSV, Excel or JSON. Comfortable with Python, Rust, SQL and web technologies, with networking fundamentals from Cisco’s CCNA. Seeking a software engineering internship.",

  /* Empty for now. To add a job, put a block inside the brackets:
     { role: "Software Intern", org: "Company", dates: "Jun 2027 – Aug 2027",
       location: "Karachi", points: ["What you did.", "Another thing."] }, */
  experience: [],

  projects: [
    {
      name: "Wisply",
      tagline: "A local-first desktop notification hub for Windows.",
      summary: "A tray app made of small background modules called “wisps”: one tracks game deals and free games, one finds new GitHub projects, one keeps reminders and ideas. It notifies you when something new turns up.",
      highlight: "The installer went from 533 MB to about 3–4 MB after the move from Python to Rust and Tauri 2.",
      points: [
        "Stores everything in local SQLite and migrates data from the earlier Python version. No account needed.",
        "A failing source doesn’t stop the others, requests back off on rate limits, and connections are limited to approved sites over HTTPS.",
        "Alpha installer 0.1.1 with a checksum and licence notices."
      ],
      meta: [["Built with", "Rust, Tauri 2, SQLite, HTML/CSS/JS"], ["Tests", "250+ automated"], ["Status", "Alpha 0.1.1, Windows"]],
      link: { label: "View on GitHub", url: "https://github.com/mdcue/wisply" }
    },
    {
      name: "Siphon",
      tagline: "A web scraper for HTML data tables.",
      summary: "A Windows desktop app and command-line tool that finds the tables on a web page and exports them as CSV, Excel or JSON, for sports stats, price lists and public datasets.",
      highlight: "", /* optional pull-quote; leave empty to hide */
      points: [
        "Fetches responsibly: respects robots.txt, pauses between requests, caches responses briefly.",
        "Cleans messy cells into real numbers and is hardened against hostile pages. Dependencies audited.",
        "Tkinter interface over a UI-free core, packaged with PyInstaller."
      ],
      meta: [["Built with", "Python, Tkinter, PyInstaller"], ["Tests", "625 automated"], ["Licence", "MIT"]],
      link: { label: "View on GitHub", url: "https://github.com/mdcue/siphon" }
    }
  ],

  skills: [
    { label: "Languages", items: "Python, Rust, JavaScript, Java, SQL, HTML/CSS" },
    { label: "Tools and frameworks", items: "Tauri 2, Tkinter, PyInstaller, Git, SQLite" },
    { label: "Practice", items: "API integration, web scraping, automated testing, application security" }
  ],

  education: [
    { dates: "Sep 2024 – present", title: "Computer Science", place: "Virtual University of Pakistan", note: "Third-year (6th semester)" },
    { dates: "Earlier", title: "HSC", place: "Adamjee Govt. Science College", note: "SSC: S.M. Public Academy Campus 04" }
  ],

  certifications: [
    { dates: "March 2026", title: "Data Analytics and Business Intelligence specialization", place: "DigiSkills.pk" },
    { dates: "January 2026", title: "CCNA: Introduction to Networks", place: "Cisco Networking Academy" }
  ],

  contact: {
    email: "msdqmovan@gmail.com",
    cv: "Muhammad_Musaddiq_CV.pdf",
    links: [
      { label: "github.com/mdcue", url: "https://github.com/mdcue" },
      { label: "linkedin.com/in/mdcue", url: "https://linkedin.com/in/mdcue" }
    ]
  }
};
