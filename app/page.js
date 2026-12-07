
import Link from "next/link";

export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="intro">WELCOME TO MY PORTFOLIO</p>
          <h1>Hello, I'm <span>Sanusi</span></h1>
          <h2>Frontend Developer</h2>
          <p>
            I build modern, responsive and user-friendly websites
            using modern web technologies.
          </p>

          <div className="hero-buttons">
            <Link href="/projects" className="btn">View My Work</Link>
            <Link href="/contact" className="btn btn-outline">Contact Me</Link>
          </div>
        </div>

        <div className="hero-image">
          <img src="/images/profile.jpg" alt="My profile picture" />
        </div>
      </section>
    </main>
  );
}
