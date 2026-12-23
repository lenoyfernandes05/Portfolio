// ---------- Your resume content: edit everything here ----------
const resume = {
  skills: [
    { label: "Web", items: "HTML, CSS, JavaScript, Git, GitHub, GitHub Pages, responsive design" },
    { label: "Also studied", items: "jQuery, Bootstrap, PHP, MySQL, Angular" },
    { label: "Programming", items: "C, C++, Java, DBMS" },
    { label: "Tools", items: "VS Code, MS Office, Tally with GST, Photoshop, CorelDRAW" },
  ],

  projects: [
    {
      title: "Online Resume Website",
      tech: "HTML, CSS, JavaScript",
      live: "https://lenoyfernandes05.github.io/Portfolio/",
      liveText: "lenoyfernandes05.github.io/Portfolio",
      code: "https://github.com/lenoyfernandes05/Portfolio",
      codeText: "github.com/lenoyfernandes05/Portfolio",
      bullets: [
        "Built a resume page whose content is kept in one JavaScript object and rendered into the page.",
        "Added clickable WhatsApp, email, GitHub and LinkedIn links, a dark mode, and print styles that save a clean A4 PDF.",
        "Deployed it with GitHub Pages and managed the code with Git.",
      ],
    },
    {
      title: "To-Do List App",
      tech: "HTML, CSS, JavaScript, localStorage",
      live: "https://lenoyfernandes05.github.io/todo-app/",
      liveText: "lenoyfernandes05.github.io/todo-app",
      code: "https://github.com/lenoyfernandes05/todo-app",
      codeText: "github.com/lenoyfernandes05/todo-app",
      bullets: [
        "Built an app to add, complete and delete tasks, with All, Active and Completed filters.",
        "Added a history log that records each action with its date and time.",
        "Saved tasks in the browser so they stay after a refresh, and added animations.",
      ],
    },
    {
      title: "Sign-Up and Login Form",
      tech: "HTML, CSS, JavaScript, Web Crypto API",
      live: "https://lenoyfernandes05.github.io/form-validation/",
      liveText: "lenoyfernandes05.github.io/form-validation",
      code: "https://github.com/lenoyfernandes05/form-validation",
      codeText: "github.com/lenoyfernandes05/form-validation",
      bullets: [
        "Built a form with live validation for name, email, Indian phone number and password rules.",
        "Added a password strength meter, show/hide password, and a login, logout and welcome flow.",
        "Hashed passwords with a random salt (SHA-256) before saving them in the browser.",
      ],
    },
  ],

  education: [
    {
      title: "Web Development Certificate",
      date: "Jul 2026 - Dec 2026",
      sub: "Digicom Training Academy, Margao | 85% (Grade OS)",
      detail: "HTML, CSS, JavaScript, jQuery, Bootstrap, PHP, MySQL, Angular",
    },
    {
      title: "Web Designing",
      date: "Apr 2026 - Jul 2026",
      sub: "Digicom Training Academy, Margao | 83% (Grade OS)",
      detail: "HTML, CSS, JavaScript, jQuery, Bootstrap, Dreamweaver, Photoshop",
    },
    {
      title: "Bachelor in Computer Education (BCED)",
      date: "Oct 2025 - Sep 2026",
      sub: "Digicom Training Academy, Margao | 74% (Grade A)",
      detail: "C, C++, Java, DBMS, MS Office, Tally with GST, PageMaker, CorelDRAW, InDesign",
    },
    {
      title: "Teaching Job Training",
      date: "22 Sep 2026 - 23 Oct 2026",
      sub: "Digicom Training Academy, Margao | Conduct: Very Good",
      detail: "",
    },
    {
      title: "HSSC, Vocational Stream (Catering and Restaurant Management)",
      date: "April 2022",
      sub: "Goa Board",
      detail: "",
    },
    {
      title: "SSC",
      date: "May 2020",
      sub: "Goa Board",
      detail: "",
    },
  ],

  certifications: [
    "Microsoft Office Specialist: PowerPoint 2019 Associate (December 2026)",
    "Certificate of Specialisation in Computer Programming, Digicom Training Academy",
    "Tally with GST, Smart Skills Council",
  ],
};

// ---------- Helpers ----------
const $ = (id) => document.getElementById(id);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function link(href, text) {
  const a = document.createElement("a");
  a.href = href;
  a.textContent = text;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}

function entryHeader(title, side) {
  const row = el("div", "row");
  row.append(el("h3", "", title), el("span", "date", side));
  return row;
}

// ---------- Render the sections ----------
function renderSkills() {
  const list = $("skills-list");
  resume.skills.forEach((skill) => {
    const li = el("li");
    li.append(el("strong", "", skill.label + ": "), document.createTextNode(skill.items));
    list.appendChild(li);
  });
}

function renderProjects() {
  const box = $("projects-list");
  resume.projects.forEach((project) => {
    const entry = el("div", "entry");
    entry.appendChild(entryHeader(project.title, project.tech));

    const sub = el("p", "sub");
    sub.append(
      document.createTextNode("Live: "),
      link(project.live, project.liveText),
      document.createTextNode(" | Code: "),
      link(project.code, project.codeText)
    );
    entry.appendChild(sub);

    const bullets = el("ul");
    project.bullets.forEach((text) => bullets.appendChild(el("li", "", text)));
    entry.appendChild(bullets);

    box.appendChild(entry);
  });
}

function renderEducation() {
  const box = $("education-list");
  resume.education.forEach((item) => {
    const entry = el("div", "entry");
    entry.appendChild(entryHeader(item.title, item.date));
    entry.appendChild(el("p", "sub", item.sub));
    if (item.detail) entry.appendChild(el("p", "", item.detail));
    box.appendChild(entry);
  });
}

function renderCertifications() {
  const list = $("cert-list");
  resume.certifications.forEach((text) => list.appendChild(el("li", "", text)));
}

renderSkills();
renderProjects();
renderEducation();
renderCertifications();

// ---------- Buttons ----------
$("print-btn").addEventListener("click", () => window.print());

// Dark mode (remembered; never applied when printing)
const themeBtn = $("theme-btn");

function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.textContent = dark ? "Light mode" : "Dark mode";
}

let savedDark = false;
try {
  savedDark = localStorage.getItem("resume-theme") === "dark";
} catch {
  savedDark = false;
}
applyTheme(savedDark);

themeBtn.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  applyTheme(dark);
  try {
    localStorage.setItem("resume-theme", dark ? "dark" : "light");
  } catch {
    // storage unavailable: the theme just won't be remembered
  }
});

// Copy email
const copyBtn = $("copy-btn");
const email = "fernandeslen0805@gmail.com";

function fallbackCopy(text) {
  const box = document.createElement("textarea");
  box.value = text;
  box.style.position = "fixed";
  box.style.opacity = "0";
  document.body.appendChild(box);
  box.select();
  const ok = document.execCommand("copy");
  box.remove();
  return ok;
}

copyBtn.addEventListener("click", async () => {
  let copied = false;
  try {
    await navigator.clipboard.writeText(email);
    copied = true;
  } catch {
    copied = fallbackCopy(email);
  }
  copyBtn.textContent = copied ? "Copied!" : "Copy failed";
  setTimeout(() => {
    copyBtn.textContent = "Copy email";
  }, 1800);
});

// ---------- Fade sections in as you scroll (screen only) ----------
const sections = document.querySelectorAll(".page section");
sections.forEach((section) => section.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  sections.forEach((section) => observer.observe(section));
} else {
  sections.forEach((section) => section.classList.add("visible"));
}