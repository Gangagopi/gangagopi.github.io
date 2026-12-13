import { FaLinkedinIn } from 'react-icons/fa6';
import { LuGithub, LuMail, LuPhone } from 'react-icons/lu';
import { SiWhatsapp } from 'react-icons/si';
import type { ContactLink } from '../../content/types';

interface ContactIconProps {
  id: ContactLink['id'];
  className?: string;
}

export function ContactIcon({ id, className }: ContactIconProps) {
  switch (id) {
    case 'email':
      return <LuMail className={className} aria-hidden={true} />;
    case 'whatsapp':
      return <SiWhatsapp className={className} aria-hidden={true} />;
    case 'phone':
    case 'phone-india':
      return <LuPhone className={className} aria-hidden={true} />;
    case 'linkedin':
      return <FaLinkedinIn className={className} aria-hidden={true} />;
    case 'github':
      return <LuGithub className={className} aria-hidden={true} />;
  }
}
