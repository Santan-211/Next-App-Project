
export default function About() {
  return (
    <main className="page-container">
      <h1>About Me</h1>
      <p className="page-subtitle">Get to know me better</p>

      <div className="about-content">
        <h2>Who Am I?</h2>
        <p>
          My name is Sanusi, and I am a passionate frontend developer
          interested in building beautiful and functional websites.
          I enjoy learning new technologies and improving my skills
          through practical projects.
        </p>

        <h2>My Skills</h2>
        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Next.js</span>
          <span>Bootstrap</span>
        </div>
      </div>
    </main>
  );
}
