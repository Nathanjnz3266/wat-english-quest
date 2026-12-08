import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuthenticatedRedirect } from "@/lib/supabase/auth-redirect";

const features = [
  { number: "01", icon: "✦", title: "Build your English foundation", copy: "Start from Pre-A1 and grow step by step with practical lessons, vocabulary and guided practice." },
  { number: "02", icon: "◎", title: "Prepare for your J-1 interview", copy: "Practice the questions you may hear about your studies, plans, program and reasons for joining." },
  { number: "03", icon: "↗", title: "Get ready for the workplace", copy: "Learn useful English for communicating with supervisors, coworkers and guests in the United States." },
];

const steps = [
  { n: "01", title: "Learn at your pace", copy: "Short lessons make it easier to build a daily learning habit." },
  { n: "02", title: "Practice with purpose", copy: "Use real-life prompts, listening activities and speaking exercises." },
  { n: "03", title: "Track your progress", copy: "Earn XP, unlock achievements and see how far you have come." },
];

export default async function LandingPage() {
  const destination = await getAuthenticatedRedirect();
  if (destination) redirect(destination);

  return (
    <main className="landing-page">
      <header className="landing-nav">
        <Link href="/" className="landing-brand" aria-label="WAT English Quest home">
          <span className="brand-symbol">WQ</span>
          <span><b>WAT English Quest</b><small>YOUR ENGLISH JOURNEY</small></span>
        </Link>
        <nav className="landing-nav-links" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#learning-path">Learning path</a>
        </nav>
        <div className="landing-nav-actions">
          <Link className="nav-login" href="/login">Log in</Link>
          <Link className="nav-cta" href="/register">Get started <span>↗</span></Link>
        </div>
      </header>

      <section className="landing-hero">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="live-dot" /> YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>Speak with confidence.<br /><em>Go further.</em></h1>
          <p className="hero-description">Build practical English for your Work & Travel USA journey — from your first introduction to your first day on the job.</p>
          <div className="hero-actions">
            <Link className="hero-primary" href="/register">Start learning for free <span>→</span></Link>
            <Link className="hero-secondary" href="/login">I already have an account</Link>
          </div>
          <div className="hero-proof"><span className="proof-avatars"><i>K</i><i>A</i><i>J</i></span><span><b>One step at a time.</b><small>Made for your Work & Travel preparation.</small></span></div>
        </div>
        <div className="hero-visual" aria-label="Illustration of a travel journal and learning progress">
          <div className="visual-sun"></div><div className="visual-orbit orbit-a"></div><div className="visual-orbit orbit-b"></div>
          <div className="visual-sticker sticker-top">YOUR JOURNEY <b>✦</b></div>
          <div className="travel-journal"><div className="journal-top"><span>WQ / FIELD NOTES</span><span>01 — 20</span></div><div className="journal-art"><div className="journal-sun"></div><div className="journal-hill hill-one"></div><div className="journal-hill hill-two"></div><div className="journal-road"></div></div><div className="journal-title">A new<br /><em>adventure.</em></div><div className="journal-bottom"><span>WORK & TRAVEL USA</span><b>LET&apos;S GO ↗</b></div></div>
          <div className="floating-card floating-progress"><span className="floating-icon">✦</span><span><small>YOUR NEXT MILESTONE</small><b>English confidence</b><i><u></u></i></span></div>
          <div className="floating-card floating-xp"><b>+120 XP</b><small>Keep it going!</small></div>
          <div className="visual-sticker sticker-bottom">LEARN · PRACTICE · GROW</div>
        </div>
        <div className="hero-bottom-note"><span>SCROLL TO EXPLORE</span><span className="scroll-line"></span><span>01 / 03</span></div>
      </section>

      <section className="landing-trust-strip" id="learning-path">
        <span>BUILT AROUND YOUR JOURNEY</span><b>English foundations</b><i>✳</i><b>J-1 interview practice</b><i>✳</i><b>Workplace communication</b>
      </section>

      <section className="landing-section landing-features">
        <div className="section-intro"><span className="section-eyebrow">A CLEAR PATH FORWARD / 01</span><h2>English that moves<br /><em>with you.</em></h2><p>Not just vocabulary lists. A structured learning path designed around the moments that matter during your Work & Travel experience.</p></div>
        <div className="feature-list">{features.map((feature) => <article className="feature-item" key={feature.number}><span className="feature-number">{feature.number}</span><span className="feature-icon">{feature.icon}</span><div><h3>{feature.title}</h3><p>{feature.copy}</p></div><span className="feature-arrow">↗</span></article>)}</div>
      </section>

      <section className="landing-how" id="how-it-works"><div className="how-heading"><span className="section-eyebrow">YOUR LEARNING RHYTHM / 02</span><h2>Small steps.<br /><em>Real progress.</em></h2></div><div className="steps-grid">{steps.map(step=><article className="step-card" key={step.n}><span>{step.n}</span><div className="step-mark">{step.n==="01"?"↗":step.n==="02"?"✳":"✦"}</div><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div></section>

      <section className="landing-cta"><div><span className="section-eyebrow">READY WHEN YOU ARE</span><h2>Your next chapter<br />is waiting.</h2><p>Start building the confidence to communicate, connect and make the most of your time in the USA.</p></div><Link href="/register" className="landing-cta-button">Create your free account <span>↗</span></Link><span className="cta-decoration">WQ</span></section>
      <footer className="landing-footer"><Link href="/" className="landing-brand"><span className="brand-symbol">WQ</span><span><b>WAT English Quest</b><small>YOUR ENGLISH JOURNEY</small></span></Link><p>Learn honestly. Communicate clearly. Grow every day.</p><div><Link href="/login">Log in</Link><Link href="/register">Create account</Link></div><small>© {new Date().getFullYear()} WAT English Quest. An independent learning platform.</small></footer>
    </main>
  );
}
