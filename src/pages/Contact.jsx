import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event) { event.preventDefault(); setSubmitted(true); event.currentTarget.reset(); }
  return <section className="content-page contact-page"><div><p className="eyebrow">GET IN TOUCH</p><h1>Send a quick note.</h1><p className="page-lead">Have a question or a suggestion for this project? Fill in the form below.</p><p className="contact-aside">This demo form does not send or store messages. It only shows a confirmation on this page.</p></div><form className="contact-form" onSubmit={handleSubmit}><div className="form-field"><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" type="text" autoComplete="name" required /></div><div className="form-field"><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required /></div><div className="form-field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows="5" required /></div><button className="submit-button" type="submit">Send message</button>{submitted && <p className="success-message" role="status">Thanks! Your message has been noted for this demo.</p>}</form></section>;
}
