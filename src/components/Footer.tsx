import { motion } from 'motion/react';
import { useEntrance } from './Motion';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ContactLinks } from './ContactModal';
import { links } from './Navbar';

export function Footer() {
  return (
    <footer>
      <motion.div className="wrap" {...useEntrance()}>
        <h2>Contact</h2>
        <ContactLinks />
        <nav aria-label="Footer">
          {links.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
          <a href="#top">Back to top <ArrowUp size={16} /></a>
        </nav>
        <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
      </motion.div>
    </footer>
  );
}
