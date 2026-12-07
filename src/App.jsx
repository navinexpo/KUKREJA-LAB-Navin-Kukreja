import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Github, Linkedin, Mail, Phone, Plus } from "lucide-react";
import { me, nav, services, skillGroups, projects, caseStudy, jobs, edu, stats, studioServices, steps, plans, quotes, faqs } from "./data";

gsap.registerPlugin(ScrollTrigger);

const THEMES = {
  dark: { bg: "#0b0c0a", fg: "#f1f1ed", ac: "#b7f34a" },
  green: { bg: "#b7f34a", fg: "#0b0c0a", ac: "#0b0c0a" },
  red: { bg: "#ff3b24", fg: "#0b0c0a", ac: "#ffffff" },
};
const SIZES = { "": 18, link: 64, view: 120, big: 150 };

const Split = ({ t }) => t.split("").map((c, i) => <span className="ch" key={i}>{c}</span>);
const Head = ({ n, label, children }) => (
  <div className="head"><span className="tag rv">{n} / {label}</span><h2 className="rv">{children}</h2></div>
);

export default function App() {
  const cur = useRef(null);
  const lab = useRef(null);
  const [open, setOpen] = useState(false);
  const [faq, setFaq] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    const apply = (k, instant) => {
      const t = THEMES[k];
      root.style.setProperty("--ac", t.ac);
      root.style.setProperty("--bg", t.bg);
      gsap.to(document.body, { backgroundColor: t.bg, color: t.fg, duration: instant ? 0 : 0.6, overwrite: true });
    };

    const ctx = gsap.context(() => {
      apply("dark", true);

      // 1) Preloader + hero intro timeline
      gsap.timeline()
        .from(".pre b", { yPercent: 110, stagger: 0.06, duration: 0.6, ease: "back.out(2)" })
        .to(".pre i", { width: "100%", duration: 0.9, ease: "power2.inOut" }, "<0.2")
        .to(".pre", { yPercent: -100, duration: 0.8, ease: "power4.inOut", delay: 0.2 })
        .set(".pre", { display: "none" })
        .from(".hero .ch", { yPercent: 120, rotate: 12, stagger: 0.04, duration: 0.8, ease: "back.out(1.7)" }, "-=0.3")
        .from(".hero .hx", { y: 30, opacity: 0, stagger: 0.12, duration: 0.7 }, "-=0.5")
        .from(".nav", { yPercent: -100, duration: 0.6 }, "<");

      // 2) Hero parallax
      gsap.to(".blob", { scale: 1.8, ease: "none", scrollTrigger: { trigger: ".hero", scrub: true, start: "top top", end: "bottom top" } });

      // 3) Scroll reveals
      gsap.utils.toArray(".rv").forEach((el) =>
        gsap.from(el, { y: 60, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } })
      );

      // 4) Image block clip reveals
      gsap.utils.toArray(".blk").forEach((el) =>
        gsap.fromTo(el, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "power4.inOut", scrollTrigger: { trigger: el, start: "top 85%" } })
      );

      // 5) Section colour change (dark → green → red …)
      gsap.utils.toArray("[data-theme]").forEach((sec) =>
        ScrollTrigger.create({ trigger: sec, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && apply(sec.dataset.theme) })
      );

      // 6) Skill bars
          gsap.utils.toArray(".chips").forEach((c) =>
        gsap.from(c.children, { scale: 0, opacity: 0, stagger: 0.03, duration: 0.5, ease: "back.out(2)", scrollTrigger: { trigger: c, start: "top 92%" } })
      );

      // 7) Counters
      gsap.utils.toArray(".num").forEach((el) => {
        const o = { v: 0 };
        gsap.to(o, { v: +el.dataset.n, duration: 2, ease: "power2.out", onUpdate: () => (el.firstChild.nodeValue = Math.round(o.v).toLocaleString("en-IN")), scrollTrigger: { trigger: el, start: "top 90%" } });
      });

      // 8) Journey line draws with scroll
      gsap.fromTo(".tline", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".tl", start: "top 70%", end: "bottom 70%", scrub: true } });

      // 9) Process steps timeline
      gsap.timeline({ scrollTrigger: { trigger: ".steps", start: "top 80%" } })
        .from(".step", { y: 80, opacity: 0, rotate: -4, stagger: 0.15, duration: 0.8, ease: "back.out(1.6)" });
    });

        // ---- Skill chips: visible by default, animate in when seen ----
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      gsap.fromTo(en.target.children, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.02, duration: 0.5, ease: "back.out(2)", clearProps: "transform,opacity" });
    }), { threshold: 0.1 });
    document.querySelectorAll(".chips").forEach((c) => io.observe(c));
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    // ---- Cursor, tilt, magnetic ----
       // ---- Cursor, tilt, magnetic ----
    gsap.set(cur.current, { xPercent: -50, yPercent: -50 });
    const qx = gsap.quickTo(cur.current, "x", { duration: 0.25 });
    const qy = gsap.quickTo(cur.current, "y", { duration: 0.25 });
    let lastTilt = null, lastMag = null, mode = null;
    const reset = (el, p) => el && gsap.to(el, { ...p, duration: 0.6, ease: "elastic.out(1,0.5)" });

    const setMode = (m) => {
      if (m === mode) return;
      mode = m;
      cur.current.className = "cur " + m;
      lab.current.textContent = m === "view" ? "VIEW" : "";
      gsap.to(cur.current, { width: SIZES[m], height: SIZES[m], duration: 0.35, ease: "back.out(2)" });
    };

    const move = (e) => {
      qx(e.clientX); qy(e.clientY);
      const tilt = e.target.closest("[data-tilt]");
      if (lastTilt && lastTilt !== tilt) reset(lastTilt, { rotateX: 0, rotateY: 0 });
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        gsap.to(tilt, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 12, rotateX: -((e.clientY - r.top) / r.height - 0.5) * 12, transformPerspective: 900, duration: 0.4 });
      }
      lastTilt = tilt;
      const mag = e.target.closest("[data-mag]");
      if (lastMag && lastMag !== mag) reset(lastMag, { x: 0, y: 0 });
      if (mag) {
        const r = mag.getBoundingClientRect();
        gsap.to(mag, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.6 });
      }
      lastMag = mag;

      // hero image par cursor bada aur black
      let inBlob = false;
      const blob = document.querySelector(".blob");
      if (blob) {
        const r = blob.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        inBlob = dx * dx + dy * dy < 1;
      }
      setMode(e.target.closest("[data-cur]")?.dataset.cur || (inBlob ? "big" : ""));
    };
    const down = () => gsap.to(cur.current, { scale: 0.6, duration: 0.15 });
    const up = () => gsap.to(cur.current, { scale: 1, duration: 0.4, ease: "back.out(3)" });
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);

    return () => {
      ctx.revert();
            io.disconnect();
      window.removeEventListener("load", refresh);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, []);

  const go = () => setOpen(false);
  const sendMail = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    window.location.href = `mailto:${me.email}?subject=${encodeURIComponent("Project enquiry from " + f.get("name"))}&body=${encodeURIComponent(f.get("msg"))}`;
  };

  return (
    <>
      <div className="cur" ref={cur}><span ref={lab} /></div>
      <div className="pre"><div>{"KUKREJA//LAB".split("").map((c, i) => <b key={i}>{c}</b>)}</div><i /></div>

      <nav className={"nav" + (open ? " open" : "")}>
        <a className="logo" href="#home" data-cur="link">K//L<span>.</span></a>
        <div className="links">{nav.map(([l, id]) => <a key={id} href={"#" + id} onClick={go} data-cur="link">{l}</a>)}</div>
        <a className="btn sm" href="#contact" data-cur="link" data-mag>LET'S TALK <ArrowUpRight size={16} /></a>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu"><span /><span /></button>
      </nav>

      <main>
        {/* 01 HERO */}
               {/* 01 HERO */}
        <section className="hero" id="home" data-theme="dark">
          <div className="blob">
            <img src="/images/hero.png" alt="Navin Kukreja" onError={(e) => e.currentTarget.remove()} />
          </div>
          <div className="hero-top hx"><span>LEAD FULLSTACK DEVELOPER · SYSTEM DESIGN ARCHITECT</span><span>INDORE, INDIA · REMOTE WORLDWIDE</span></div>
          <h1><span className="line"><Split t="NAVIN" /></span><span className="line ac"><Split t="KUKREJA" /><i>®</i></span></h1>
          <div className="hero-bot hx">
            <p>10+ YEARS · AI AGENTS · CLOUD · FULL STACK<br />IDEAS INTO PRODUCTS PEOPLE ENJOY USING.</p>
            <a className="round" href="#work" data-cur="link" data-mag><ArrowUpRight size={30} /></a>
          </div>
        </section>

        {/* 02 MARQUEE */}
        <div className="marq" data-theme="green"><div>{[0, 1].map((i) => <span key={i}>AI AGENTS ✳ RAG ✳ SYSTEM DESIGN ✳ FULL STACK ✳ CLOUD ✳ MENTORING ✳&nbsp;</span>)}</div></div>

        {/* 03 ABOUT */}
        <section className="sec" id="about" data-theme="dark">
          <Head n="01" label="ABOUT">NOT JUST CODE.<br /><em>CREATING IMPACT.</em></Head>
          <div className="about">
            <div className="blk mark" data-tilt data-cur="view">N<em>.</em><img src="/images/navin.jpg" alt="Navin Kukreja" onError={(e) => e.currentTarget.remove()} /></div>
            <div className="rv">
              <p className="big">I'm Navin: a Lead Fullstack Developer and System Design Architect from Indore, and the founder of KUKREJA//LAB. I turn ideas into digital experiences, <em>with a touch of AI.</em></p>
              <p className="mut">My toolkit runs from React, Next.js, Node.js, Go, Java and Rust to AWS, GCP, Azure and the new world of LLMs and AI agents. I love building sleek frontends, scalable systems and smart AI features, and making technology feel simple but powerful.</p>
              <p className="mut">Tech never stops evolving, and neither do I. I mentor developers and run a YouTube channel where I break down tech concepts and trends. For me it's about listening, collaborating and delivering, so that clients, developers and creators all speak the same language.</p>
              <div className="pills">{["Lead Fullstack Developer", "System Design Architect", "AI Automation", "Mentor", "YouTube Creator"].map((p) => <span key={p} data-cur="link">{p}</span>)}</div>
            </div>
          </div>
        </section>

        {/* 04 EXPERTISE */}
        <section className="sec" id="expertise" data-theme="dark">
          <Head n="02" label="EXPERTISE">IDEAS INTO<br /><em>REALITY.</em></Head>
          <div className="grid3">
            {services.map(([t, d], i) => (
              <article className="card rv" key={t} data-tilt data-cur="link">
                <span>0{i + 1}</span><h3>{t}</h3><p>{d}</p><ArrowUpRight className="arr" />
              </article>
            ))}
          </div>
        </section>

        {/* 05 SKILLS */}
        <section className="sec" id="skills" data-theme="green">
          <Head n="03" label="SKILLS">MY DIGITAL<br /><em>ARSENAL.</em></Head>
          <div className="grid3">
            {skillGroups.map((g) => (
              <div className="skillbox rv" key={g.name}>
                <h3>{g.name}</h3><p>{g.note}</p>
                <div className="chips">{g.items.map((s) => <span key={s} data-cur="link">{s}</span>)}</div>
                </div>
            ))}
          </div>
          <p className="note rv">This list keeps growing: I learn something new every month.</p>
        </section>

        {/* 06 PROJECTS */}
        <section className="sec" id="work" data-theme="red">
          <Head n="04" label="SELECTED WORK">BUILT WITH<br /><em>INTENTION.</em></Head>
          {projects.map((p) => (
            <article className="pj" key={p.n}>
              <div className="blk pimg" data-cur="view" data-tilt><span className="pnum">{p.n}</span><img src={`/images/project${Number(p.n)}.jpg`} alt={p.name} onError={(e) => e.currentTarget.remove()} /><span className="pstack">{p.stack}</span></div>
              <div className="pinfo rv">
                <small>{p.type}</small><h3>{p.name}</h3>
                <dl><dt>Problem</dt><dd>{p.problem}</dd><dt>Approach</dt><dd>{p.approach}</dd><dt>Outcome</dt><dd>{p.result}</dd></dl>
              </div>
            </article>
          ))}
          <p className="note rv">Client names are kept private. Live links and screenshots are available on request.</p>
        </section>

        {/* 07 CASE STUDY */}
        <section className="sec" id="case" data-theme="dark">
          <Head n="05" label="CASE STUDY">HOW I<br /><em>WORK.</em></Head>
          <p className="big rv">{caseStudy.title}</p>
          <div className="grid4">
            {caseStudy.steps.map(([t, d], i) => (
              <article className="card rv" key={t} data-cur="link"><span>PHASE 0{i + 1}</span><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </section>

        {/* 08 EXPERIENCE */}
        <section className="sec" id="journey" data-theme="dark">
          <Head n="06" label="EXPERIENCE">THE JOURNEY<br /><em>SO FAR.</em></Head>
          <div className="tl">
            <div className="tline" />
            {jobs.map((j) => (
              <div className="job rv" key={j.when} data-cur="link">
                <small>{j.when}</small><h3>{j.role}</h3><b className="co">{j.co}</b><p>{j.text}</p>
                <ul>{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="edu rv" data-cur="link"><small>EDUCATION · {edu.when}</small><h3>{edu.degree}</h3><p>{edu.school}</p><p className="mut">{edu.extra}</p></div>
        </section>

        {/* 09 ACHIEVEMENTS */}
        <section className="sec" data-theme="green">
          <Head n="07" label="NUMBERS">PROOF IN<br /><em>NUMBERS.</em></Head>
          <div className="grid4">
            {stats.map(([n, s, l]) => (
              <div className="stat rv" key={l} data-cur="link"><b><span className="num" data-n={n}>0</span>{s}</b><p>{l}</p></div>
            ))}
          </div>
        </section>

        {/* 10 PROCESS */}
        <section className="sec" id="process" data-theme="dark">
          <Head n="08" label="PROCESS">FROM HELLO<br /><em>TO LAUNCH.</em></Head>
          <div className="steps">
            {steps.map(([n, t, d]) => (
              <div className="step" key={n} data-tilt data-cur="link"><span>{n}</span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </section>

        {/* 11 STUDIO */}
        <section className="sec" id="studio" data-theme="dark">
          <Head n="09" label="THE STUDIO">KUKREJA<em>//LAB.</em></Head>
          <p className="big rv">My independent studio for brands and founders. One senior developer, a trusted network of designers, and a process built around your goals.</p>
          <div className="grid3">
            {plans.map(([t, d]) => (
              <article className="card rv" key={t} data-tilt data-cur="link"><h3>{t}</h3><p>{d}</p><ArrowUpRight className="arr" /></article>
            ))}
          </div>
          <div className="chips lt rv">{studioServices.map((x) => <span key={x} data-cur="link">{x}</span>)}</div>
        </section>

        {/* 12 TESTIMONIALS */}
        <section className="sec" data-theme="red">
          <Head n="10" label="VOICES">WHAT CLIENTS<br /><em>SAY.</em></Head>
          <div className="grid3">
            {quotes.map(([n, q], i) => (
              <blockquote className="quote rv" key={i} data-tilt data-cur="link">“{q}”<cite>— {n}</cite></blockquote>
            ))}
          </div>
        </section>

        {/* 13 FAQ */}
        <section className="sec" id="faq" data-theme="dark">
          <Head n="11" label="FAQ">GOOD<br /><em>QUESTIONS.</em></Head>
          <div className="faq">
            {faqs.map(([q, a], i) => (
              <div className={"fq rv" + (faq === i ? " on" : "")} key={q} onClick={() => setFaq(faq === i ? -1 : i)} data-cur="link">
                <h3>{q}<Plus /></h3><div><p>{a}</p></div>
              </div>
            ))}
          </div>
        </section>

        {/* 14 CONTACT */}
        <section className="sec" id="contact" data-theme="green">
          <Head n="12" label="CONTACT">LET'S MAKE<br /><em>IT HAPPEN.</em></Head>
          <a className="mail rv" href={"mailto:" + me.email} data-cur="view">{me.email}<ArrowUpRight /></a>
          <form className="form rv" onSubmit={sendMail}>
            <input name="name" placeholder="YOUR NAME" required />
            <textarea name="msg" placeholder="TELL ME ABOUT YOUR PROJECT" rows="4" required />
            <button className="btn dk" data-cur="link" data-mag>SEND MESSAGE <ArrowUpRight size={16} /></button>
          </form>
          <div className="socials rv">
            <a href={me.linkedin} target="_blank" rel="noreferrer" data-cur="link"><Linkedin /> LINKEDIN</a>
            <a href={me.github} target="_blank" rel="noreferrer" data-cur="link"><Github /> GITHUB</a>
            <a href={"mailto:" + me.email} data-cur="link"><Mail /> EMAIL</a>
            <a href={"tel:+91" + me.phone} data-cur="link"><Phone /> +91 {me.phone}</a>
          </div>
        </section>
      </main>

      <footer data-theme="dark"><a className="logo" href="#home">K//L<span>.</span></a><span>© 2026 KUKREJA//LAB · BUILT WITH INTENTION</span><a href="#home" data-cur="link">BACK TO TOP ↑</a> </footer>
            <div className="sign">by <a href="https://www.linkedin.com/in/rohit-bhatnagar-362a093a6/" target="_blank" rel="noreferrer">Rohit</a> · KUKREJA//LAB</div>
    </>
  );
}
