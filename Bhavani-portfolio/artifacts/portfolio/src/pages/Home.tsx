import { motion, useInView } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import {
  MapPin, Mail, Github, Linkedin, GraduationCap,
  Briefcase, Code, ExternalLink, Award, FolderDot,
  Download, Send, CheckCircle2, ArrowUpRight, BookOpen,
  ChevronRight,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import certCoursera  from "@assets/Screenshot_20260507_101743_20260507_102107_1778129547215.jpg";
import certApprotech from "@assets/Screenshot_20260507_101817_20260507_102054_1778129547302.jpg";
import certExcel     from "@assets/Screenshot_20260507_101904_20260507_102035_1778129547369.jpg";
import certIste      from "@assets/Screenshot_20260507_100331_20260507_101528_1778129547416.jpg";
import certPython    from "@assets/Screenshot_20260507_100335_20260507_101509_1778129547501.jpg";
import certThiranex  from "@assets/Screenshot_20260609_083417_20260609_084850_1782452868604.jpg";

/* ── variants ── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut", delay: d } }),
};
const fadeLeft = {
  hidden: { opacity: 0, x: -28 },
  visible: (d = 0) => ({ opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut", delay: d } }),
};

/* ── typing hook ── */
const ROLES = ["Aspiring Full Stack Developer", "Web Developer", "UI/UX Enthusiast", "CSE Student"];
function useTyping() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const target = ROLES[idx];
    let t: ReturnType<typeof setTimeout>;
    if (!del && text.length < target.length)      t = setTimeout(() => setText(target.slice(0, text.length + 1)), 75);
    else if (!del && text.length === target.length) t = setTimeout(() => setDel(true), 2000);
    else if (del && text.length > 0)               t = setTimeout(() => setText(text.slice(0, -1)), 40);
    else { setDel(false); setIdx((i) => (i + 1) % ROLES.length); }
    return () => clearTimeout(t);
  }, [text, del, idx]);
  return text;
}

/* ── animated skill bar ── */
function SkillBar({ label, pct, delay }: { label: string; pct: number; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-foreground">{label}</span>
        <span className="font-mono text-muted-foreground">{pct}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : { width: 0 }}
          transition={{ duration: 1.1, ease: "easeOut", delay }}
        />
      </div>
    </div>
  );
}

export default function Home() {
  const typed = useTyping();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const s = encodeURIComponent(`Portfolio message from ${form.name}`);
    const b = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.open(`mailto:bhavanig1801@gmail.com?subject=${s}&body=${b}`, "_blank");
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name: "", email: "", message: "" }); }, 4000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>

        {/* ════════════════════════════════════════
            HERO
        ════════════════════════════════════════ */}
        <section id="hero" className="relative min-h-[100dvh] flex flex-col justify-center px-5 sm:px-8 md:px-12 container mx-auto overflow-hidden">
          {/* animated blobs */}
          {[
            { cls: "top-[-15%] left-[-8%] w-[65vw] h-[65vw] bg-primary/20", dur: 9, dx: 30, dy: -20 },
            { cls: "bottom-[-10%] right-[-5%] w-[55vw] h-[55vw] bg-secondary/20", dur: 11, dx: -25, dy: 20, delay: 1 },
            { cls: "top-[35%] right-[15%] w-[28vw] h-[28vw] bg-primary/10", dur: 7, dx: 18, dy: 18, delay: 2 },
          ].map((b, i) => (
            <motion.div key={i}
              className={`absolute rounded-full blur-[120px] pointer-events-none -z-10 max-w-[500px] max-h-[500px] ${b.cls}`}
              animate={{ x: [0, b.dx, 0], y: [0, b.dy, 0] }}
              transition={{ duration: b.dur, repeat: Infinity, ease: "easeInOut", delay: (b as any).delay ?? 0 }}
            />
          ))}

          <div className="max-w-3xl z-10 pt-24 pb-12">
            {/* location pill */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-7 px-3 py-1.5 rounded-full glass-card border border-white/10">
              <MapPin size={13} className="text-primary" /> Chennai, India
            </motion.div>

            {/* avatar */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05} className="mb-7">
              <div className="relative inline-flex">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl glass-card border border-primary/40 shadow-neon-blue flex items-center justify-center text-xl sm:text-2xl font-bold text-gradient select-none">
                  BG
                </div>
                <span className="absolute -bottom-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-500 border-2 border-background ring-2 ring-emerald-500/20" />
              </div>
            </motion.div>

            {/* headline */}
            <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={0.1}
              className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-4">
              Hi, I'm <span className="text-gradient">Bhavani G</span>
            </motion.h1>

            {/* typing */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.2}
              className="text-lg sm:text-2xl md:text-3xl font-heading text-muted-foreground mb-6 flex items-center gap-1 min-h-[2rem] sm:min-h-[2.5rem]">
              <span>{typed}</span>
              <span className="w-0.5 h-5 sm:h-7 bg-primary rounded-full animate-pulse ml-0.5" />
            </motion.div>

            <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={0.3}
              className="text-base sm:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
              Passionate about crafting responsive, user-friendly web experiences. Seeking a web development internship to grow and contribute to real-world projects.
            </motion.p>

            {/* CTA buttons */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.4}
              className="flex flex-wrap gap-3">
              <button onClick={() => scrollTo("projects")}
                className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-primary to-secondary shadow-neon-blue hover:opacity-90 active:scale-95 transition-all"
                data-testid="btn-view-work">
                View My Work
              </button>
              <a href="/Bhavani_Resume.html" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base glass-card border border-primary/40 text-foreground hover:border-primary/70 shadow-neon-blue active:scale-95 transition-all"
                data-testid="btn-resume">
                <Download size={16} /> Resume
              </a>
              <a href="https://github.com/bhavanig1801-hub" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base glass-card border border-white/10 text-foreground hover:border-white/30 active:scale-95 transition-all"
                data-testid="btn-github">
                <Github size={16} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/bhavani-g-b408aa33a" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base glass-card border border-white/10 text-foreground hover:border-[#0A66C2]/50 active:scale-95 transition-all"
                data-testid="btn-linkedin">
                <Linkedin size={16} /> LinkedIn
              </a>
            </motion.div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            ABOUT
        ════════════════════════════════════════ */}
        <PageSection id="about" title="About Me">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 items-start">
            <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}
              className="md:col-span-3 space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>I'm a 3rd-year Computer Science Engineering student at <span className="text-foreground font-medium">Karpaga Vinayaga College of Engineering and Technology</span>, Chennai, with a passion for building things on the web.</p>
              <p>My focus is on web development and UI design — crafting interfaces that are responsive, clean, and purposeful. I've applied these skills through internships at <span className="text-primary font-medium">Oasis Infobyte</span>, <span className="text-primary font-medium">Approtech R&D Solutions</span>, and <span className="text-primary font-medium">Thiranex</span>, building real full-stack projects under real constraints.</p>
              <p>I'm currently expanding into Webflow and modern frontend frameworks, and I'm actively looking for internship opportunities where I can contribute and grow.</p>
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} custom={0.1}
              className="md:col-span-2 glass-card border border-white/10 rounded-2xl p-6 shadow-neon-blue space-y-4">
              {[
                { label: "Degree", value: "B.E. Computer Science" },
                { label: "College", value: "KVCET, Chennai" },
                { label: "Year", value: "3rd Year (2024–2028)" },
                { label: "Focus", value: "Web Development & UI" },
                { label: "Status", value: "Open to Internships" },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground w-24 shrink-0">{label}</span>
                  <span className="text-sm font-medium text-foreground">{value}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </PageSection>

        {/* ════════════════════════════════════════
            EDUCATION
        ════════════════════════════════════════ */}
        <PageSection id="education" title="Education">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}
            className="glass-card border border-white/10 rounded-2xl p-6 sm:p-8 max-w-3xl group hover:border-primary/40 hover:shadow-neon-blue transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/15 to-secondary/10 rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-500" />
            <div className="flex items-start gap-4 sm:gap-6">
              <div className="p-3 sm:p-4 rounded-2xl bg-primary/10 border border-primary/20 text-primary shrink-0">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3 className="text-lg sm:text-2xl font-bold mb-1">B.E. Computer Science Engineering</h3>
                <p className="text-primary font-heading text-base sm:text-lg mb-4">Karpaga Vinayaga College of Engineering and Technology</p>
                <div className="flex flex-wrap gap-3">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">2024 – 2028</span>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary">3rd Year</span>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground">Chennai, India</span>
                </div>
              </div>
            </div>
          </motion.div>
        </PageSection>

        {/* ════════════════════════════════════════
            EXPERIENCE
        ════════════════════════════════════════ */}
        <PageSection id="experience" title="Internship Experience">
          <div className="space-y-6 max-w-4xl">
            {[
              {
                role: "Web Development Intern",
                company: "Oasis Infobyte",
                period: "1 Month",
                color: "primary" as const,
                points: [
                  "Built responsive web pages using HTML, CSS, and JavaScript.",
                  "Completed web development and UI design projects from scratch.",
                  "Strengthened understanding of UI design principles and user experience.",
                ],
              },
              {
                role: "Full Stack Development Intern (Java)",
                company: "Approtech R&D Solutions Pvt Ltd",
                period: "Dec 2025 – Jan 2026",
                color: "secondary" as const,
                points: [
                  "Developed 'AgeWise – Smart Age Calculator' end-to-end using Java and frontend technologies.",
                  "Demonstrated strong technical proficiency and professional behaviour.",
                  "Gained hands-on experience with full stack development workflows.",
                ],
              },
              {
                role: "Full Stack Development Intern",
                company: "Thiranex",
                period: "Apr 2026 – May 2026",
                color: "primary" as const,
                points: [
                  "Built 4 full-stack projects: Personal Portfolio, Task Management App, E-Commerce Web App, and Blog Platform.",
                  "Worked with HTML, CSS, JavaScript, Node.js/Express.js, and database integration (MySQL/MongoDB/PostgreSQL).",
                  "Implemented user authentication, CRUD operations, RESTful APIs, and responsive design across all projects.",
                ],
              },
            ].map((exp, i) => (
              <motion.div key={exp.company}
                variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} custom={i * 0.1}
                className={`glass-card border border-white/10 rounded-2xl p-5 sm:p-7 hover:border-${exp.color}/30 hover:shadow-neon-${exp.color === "primary" ? "blue" : "purple"} transition-all duration-300 group`}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5">
                  <div>
                    <h3 className="text-base sm:text-xl font-bold text-foreground leading-tight">{exp.role}</h3>
                    <div className={`text-${exp.color} flex items-center gap-1.5 mt-1 text-sm sm:text-base font-heading`}>
                      <Briefcase size={15} />{exp.company}
                    </div>
                  </div>
                  <span className={`shrink-0 self-start text-xs font-mono px-3 py-1.5 rounded-full bg-${exp.color}/10 border border-${exp.color}/20 text-${exp.color}`}>
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {exp.points.map((pt, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm sm:text-base text-muted-foreground">
                      <ChevronRight size={16} className={`text-${exp.color} shrink-0 mt-0.5`} />
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </PageSection>

        {/* ════════════════════════════════════════
            SKILLS
        ════════════════════════════════════════ */}
        <PageSection id="skills" title="Skills">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            {/* Skill bars */}
            <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}
              className="glass-card border border-white/10 rounded-2xl p-6 space-y-5 hover:border-primary/30 hover:shadow-neon-blue transition-all duration-300">
              <h3 className="font-bold text-base mb-2">Technical Proficiency</h3>
              <SkillBar label="HTML & CSS" pct={85} delay={0.1} />
              <SkillBar label="JavaScript" pct={72} delay={0.2} />
              <SkillBar label="Python" pct={65} delay={0.3} />
              <SkillBar label="Java" pct={60} delay={0.4} />
              <SkillBar label="UI/UX Design" pct={68} delay={0.5} />
            </motion.div>

            {/* Skill tags */}
            <div className="space-y-5">
              {[
                { title: "Web Technologies", items: ["HTML", "CSS", "JavaScript"], delay: 0 },
                { title: "Programming", items: ["Python", "Java"], delay: 0.1 },
                { title: "Tools & Platforms", items: ["GitHub", "MS Excel", "Webflow"], delay: 0.2 },
                { title: "Core", items: ["Responsive Design", "UI/UX Basics", "Problem Solving"], delay: 0.3 },
              ].map(({ title, items, delay }) => (
                <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} custom={delay}
                  className="glass-card border border-white/10 rounded-xl p-4 hover:border-primary/30 transition-all duration-300">
                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">{title}</p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span key={item}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-background/60 border border-white/10 text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors cursor-default">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </PageSection>

        {/* ════════════════════════════════════════
            CURRENTLY LEARNING
        ════════════════════════════════════════ */}
        <PageSection id="learning" title="Currently Learning">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl">
            {[
              { name: "Webflow", desc: "Building no-code/low-code responsive websites visually.", pct: 40, color: "primary" },
              { name: "React.js", desc: "Component-based UI development and state management.", pct: 35, color: "secondary" },
              { name: "UI/UX Design", desc: "Design principles, Figma workflows, and user research.", pct: 50, color: "primary" },
            ].map((item, i) => (
              <motion.div key={item.name}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} custom={i * 0.1}
                whileHover={{ y: -6 }}
                className="glass-card border border-white/10 rounded-2xl p-5 hover:border-primary/40 hover:shadow-neon-blue transition-all duration-300 group">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                    <BookOpen size={18} />
                  </div>
                  <h3 className="font-bold text-foreground">{item.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{item.desc}</p>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground font-mono">Progress</span>
                    <span className={`text-${item.color} font-mono`}>{item.pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut", delay: i * 0.1 + 0.2 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </PageSection>

        {/* ════════════════════════════════════════
            PROJECTS
        ════════════════════════════════════════ */}
        <PageSection id="projects" title="Projects">
          {/* Thiranex internship projects label */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}
            className="flex items-center gap-3 mb-6">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground px-3 py-1 rounded-full glass-card border border-primary/20 text-primary">
              Thiranex Internship Projects
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/20 to-transparent" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-8 max-w-4xl">
            {[
              {
                title: "Personal Portfolio Website",
                desc: "Full-stack personal portfolio with frontend (HTML/CSS/JS or React.js), Node.js/Express backend, and database-stored project details. Deployed live on a hosting platform.",
                tags: ["React.js", "Node.js", "Express", "PostgreSQL"],
                outcome: "Frontend + backend + database integration",
              },
              {
                title: "Task Management Application",
                desc: "Full-stack task app with user authentication & authorization, CRUD operations for tasks, real-time updates via WebSockets, and fully responsive design.",
                tags: ["Node.js", "Express", "MongoDB", "WebSockets"],
                outcome: "Full-stack app with real-time data handling",
              },
              {
                title: "E-Commerce Web Application",
                desc: "Online store with product catalog, cart, and checkout. Includes role-based access (Admin/User), product & order management APIs, and database integration.",
                tags: ["React.js", "Node.js", "MySQL", "REST API"],
                outcome: "Complex full-stack with real-world features",
              },
              {
                title: "Blog Platform with Comments",
                desc: "Blogging platform with user registration, login, and authentication. Users can create, edit, and delete posts and interact through a comment section backed by RESTful APIs.",
                tags: ["Node.js", "Express", "MongoDB", "REST API"],
                outcome: "Content management with user interaction",
              },
            ].map((proj, i) => (
              <motion.div key={proj.title}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} custom={i * 0.08}
                whileHover={{ y: -6 }}
                className="glass-card border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col group hover:border-primary/40 hover:shadow-neon-blue transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FolderDot size={18} className="text-primary" />
                </div>
                <h3 className="text-base sm:text-lg font-bold mb-2 group-hover:text-primary transition-colors">{proj.title}</h3>
                <p className="text-sm text-muted-foreground mb-3 flex-grow leading-relaxed">{proj.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {proj.tags.map((t) => (
                    <span key={t} className="text-xs font-mono px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-primary">{t}</span>
                  ))}
                </div>
                <div className="pt-3 border-t border-white/5">
                  <p className="text-xs text-muted-foreground italic">{proj.outcome}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Earlier projects */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}
            className="flex items-center gap-3 mb-6">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground px-3 py-1 rounded-full glass-card border border-secondary/20 text-secondary">
              Earlier Projects
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-secondary/20 to-transparent" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {[
              { title: "Portfolio Website", desc: "Personal portfolio built with HTML, CSS, and JavaScript featuring responsive design and clean UI.", tags: ["HTML", "CSS", "JavaScript"], link: "https://github.com/bhavanig1801-hub" },
              { title: "Landing Page", desc: "Visually appealing landing page focused on clean UI layout, visual hierarchy, and full responsiveness.", tags: ["HTML", "CSS", "JavaScript"], link: "https://github.com/bhavanig1801-hub" },
              { title: "Temperature Converter", desc: "Interactive web app with real-time Celsius, Fahrenheit, and Kelvin conversion using JavaScript.", tags: ["HTML", "CSS", "JavaScript"], link: "https://github.com/bhavanig1801-hub" },
            ].map((proj, i) => (
              <motion.div key={proj.title}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} custom={i * 0.1}
                whileHover={{ y: -8 }}
                className="glass-card border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col group hover:border-secondary/40 hover:shadow-neon-purple transition-all duration-300">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-neon-blue">
                  <FolderDot size={20} className="text-primary" />
                </div>
                <h3 className="text-base sm:text-lg font-bold mb-2 group-hover:text-primary transition-colors">{proj.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-grow leading-relaxed">{proj.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proj.tags.map((t) => (
                    <span key={t} className="text-xs font-mono px-2 py-0.5 rounded-md bg-secondary/10 border border-secondary/20 text-secondary">{t}</span>
                  ))}
                </div>
                <a href={proj.link} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground hover:text-primary transition-colors mt-auto pt-3 border-t border-white/5"
                  data-testid={`link-project-${i}`}>
                  <Github size={15} /> View on GitHub <ArrowUpRight size={13} className="opacity-60" />
                </a>
              </motion.div>
            ))}
          </div>
        </PageSection>

        {/* ════════════════════════════════════════
            CERTIFICATIONS
        ════════════════════════════════════════ */}
        <PageSection id="certifications" title="Certifications">
          {/* Cert summary cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mb-10">
            {[
              { name: "Develop a Company Website with Wix", issuer: "Coursera · Dec 2025" },
              { name: "Full Stack Development – Java (Internship)", issuer: "Approtech R&D Solutions · 2025–2026" },
              { name: "Basics of Excel Spreadsheet & Workbook", issuer: "UniAthena / Cambridge IQ · Dec 2025" },
              { name: "ISTE Student Member", issuer: "Indian Society for Technical Education · 2024–2028" },
              { name: "Python Programming – Grade A+", issuer: "CodeFobe · Feb 2025" },
              { name: "Full Stack Development (Internship)", issuer: "Thiranex · Apr–May 2026" },
            ].map((c, i) => (
              <motion.div key={c.name}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} custom={i * 0.07}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-3 p-4 glass-card border border-white/10 rounded-xl hover:border-primary/40 hover:shadow-neon-blue transition-all duration-300">
                <div className="p-2.5 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 text-secondary shrink-0">
                  <Award size={20} />
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground leading-tight">{c.name}</p>
                  <p className="text-xs text-muted-foreground font-mono mt-0.5">{c.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certificate images */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { src: certThiranex,  alt: "Thiranex – Full Stack Development Internship" },
              { src: certCoursera,  alt: "Coursera – Develop a Company Website with Wix" },
              { src: certApprotech, alt: "Approtech – Full Stack Development Java" },
              { src: certExcel,     alt: "UniAthena – Excel Spreadsheet & Workbook" },
              { src: certIste,      alt: "ISTE Student Member" },
              { src: certPython,    alt: "CodeFobe – Python Programming Grade A+" },
            ].map(({ src, alt }, i) => (
              <motion.div key={alt}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} custom={i * 0.07}
                whileHover={{ scale: 1.03, y: -4 }}
                className="rounded-2xl overflow-hidden glass-card border border-white/10 hover:border-primary/40 hover:shadow-neon-blue transition-all duration-300 cursor-zoom-in">
                <img src={src} alt={alt} className="w-full h-auto object-cover" loading="lazy" data-testid={`img-cert-${i}`} />
              </motion.div>
            ))}
          </div>
        </PageSection>

        {/* ════════════════════════════════════════
            CONTACT
        ════════════════════════════════════════ */}
        <PageSection id="contact" title="Contact">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 max-w-5xl">

            {/* Info */}
            <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}
              className="space-y-5">
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                I'm actively seeking web development internship opportunities. Feel free to reach out — I'm always happy to connect!
              </p>
              {[
                { href: "mailto:bhavanig1801@gmail.com", icon: <Mail size={18} />, label: "Email", value: "bhavanig1801@gmail.com", test: "link-email" },
                { href: "https://www.linkedin.com/in/bhavani-g-b408aa33a", icon: <Linkedin size={18} />, label: "LinkedIn", value: "bhavani-g-b408aa33a", test: "link-linkedin", ext: true },
                { href: "https://github.com/bhavanig1801-hub", icon: <Github size={18} />, label: "GitHub", value: "bhavanig1801-hub", test: "link-github", ext: true },
              ].map(({ href, icon, label, value, test, ext }) => (
                <a key={label} href={href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 p-4 glass-card border border-white/10 rounded-xl hover:border-primary/50 hover:shadow-neon-blue transition-all group"
                  data-testid={test}>
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors shrink-0">{icon}</div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{label}</p>
                    <p className="text-sm font-medium text-foreground">{value}</p>
                  </div>
                </a>
              ))}
            </motion.div>

            {/* Form */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} custom={0.1}
              className="glass-card border border-white/10 rounded-2xl p-6 sm:p-8 shadow-neon-purple relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/15 rounded-full blur-[60px] pointer-events-none" />
              {sent ? (
                <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
                  <CheckCircle2 size={48} className="text-primary" />
                  <p className="font-bold text-lg">Message Sent!</p>
                  <p className="text-sm text-muted-foreground">Your email client should open with the message pre-filled.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 relative z-10" data-testid="form-contact">
                  <h3 className="text-lg font-bold mb-5">Send a Message</h3>
                  {(["name", "email"] as const).map((key) => (
                    <div key={key} className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground" htmlFor={`f-${key}`}>{key}</label>
                      <input id={`f-${key}`} type={key === "email" ? "email" : "text"} required
                        placeholder={key === "name" ? "Your name" : "your@email.com"}
                        value={form[key]}
                        onChange={(e) => setForm((s) => ({ ...s, [key]: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl bg-background/50 border border-white/10 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors backdrop-blur-sm"
                        data-testid={`input-${key}`} />
                    </div>
                  ))}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground" htmlFor="f-msg">Message</label>
                    <textarea id="f-msg" required rows={4} placeholder="Write your message..."
                      value={form.message}
                      onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-background/50 border border-white/10 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors resize-none backdrop-blur-sm"
                      data-testid="input-message" />
                  </div>
                  <button type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-primary to-secondary hover:opacity-90 active:scale-[0.98] transition-all shadow-neon-blue"
                    data-testid="btn-submit">
                    <Send size={16} /> Send Message
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </PageSection>
      </main>

      {/* ════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════ */}
      <footer className="border-t border-white/8 py-10 px-5 sm:px-8">
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Brand */}
            <div className="text-center sm:text-left">
              <div className="text-xl font-bold text-gradient mb-1">Bhavani G</div>
              <p className="text-xs text-muted-foreground font-mono">Aspiring Full Stack Developer · Chennai, India</p>
            </div>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { href: "mailto:bhavanig1801@gmail.com", icon: <Mail size={18} />, label: "Email" },
                { href: "https://www.linkedin.com/in/bhavani-g-b408aa33a", icon: <Linkedin size={18} />, label: "LinkedIn", ext: true },
                { href: "https://github.com/bhavanig1801-hub", icon: <Github size={18} />, label: "GitHub", ext: true },
              ].map(({ href, icon, label, ext }) => (
                <a key={label} href={href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="w-9 h-9 rounded-full glass-card border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:shadow-neon-blue transition-all"
                  data-testid={`footer-${label.toLowerCase()}`}>
                  {icon}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-white/5 text-center text-xs text-muted-foreground font-mono">
            © {new Date().getFullYear()} Bhavani G · All rights reserved · Built with React & Framer Motion
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ── Section wrapper ── */
function PageSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="py-20 sm:py-24 px-5 sm:px-8 md:px-12 container mx-auto">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}
        className="mb-10 sm:mb-14">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gradient inline-block pb-1">{title}</h2>
        <div className="w-16 sm:w-24 h-1 sm:h-1.5 bg-gradient-to-r from-primary to-secondary mt-3 rounded-full" />
      </motion.div>
      {children}
    </section>
  );
}
