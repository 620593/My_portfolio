import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO as profile } from '../data/portfolioData';
import { Modal } from './Modal';

export function ContactLinks() {
  return (
    <div className="contact-links">
      <a href={`mailto:${profile.email}`}><Mail />{profile.email}</a>
      <a href={`tel:${profile.phone.replace(/\s/g,'')}`}><Phone />{profile.phone}</a>
      <a href={profile.github} target="_blank" rel="noreferrer"><Github />GitHub</a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin />LinkedIn</a>
    </div>
  );
}

export function ContactModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="Contact" onClose={onClose} className="contact-modal">
      <div className="modal-body">
        <p className="text-lg font-semibold">{profile.name}</p>
        <ContactLinks />
        <form onSubmit={event => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const body = `${form.get('message')}\n\n${form.get('name')}\n${form.get('email')}`;
          window.location.href = `mailto:${profile.email}?subject=AI%20Engineering%20Inquiry&body=${encodeURIComponent(body)}`;
        }}>
          <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
          <label>Your email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          <label>Message<textarea name="message" required rows={3} maxLength={1200} /></label>
          <p>Review and send the draft in your email app.</p>
          <button className="btn primary"><Mail size={18} />Open email draft</button>
        </form>
      </div>
    </Modal>
  );
}
