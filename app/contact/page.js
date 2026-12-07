
export default function Contact() {
  return (
    <main className="page-container">
      <h1>Contact Me</h1>
      <p className="page-subtitle">Let's work together</p>

      <div className="contact-content">
        <h2>Get In Touch</h2>
        <p>If you have a project or opportunity, feel free to contact me.</p>

        <div className="contact-details">
          <p>Email: sanusi@example.com</p>
          <p>Location: Nigeria</p>
        </div>

        <a href="mailto:sanusi@example.com" className="btn">
          Send Me an Email
        </a>
      </div>
    </main>
  );
}
