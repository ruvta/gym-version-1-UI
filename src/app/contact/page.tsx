import { ContactHero } from '@/components/contact/contact-hero';
import { ContactForm } from '@/components/contact/contact-form';
import { ContactInfo } from '@/components/contact/contact-info';
import { ContactMap } from '@/components/contact/contact-map';

export const metadata = {
  title: 'Contact Us - FitZone',
  description: 'Get in touch with FitZone. Visit our location, call us, or send a message. We\'re here to help you start your fitness journey.',
};

export default function Contact() {
  return (
    <div className="flex flex-col">
      <ContactHero />
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <ContactForm />
        <ContactInfo />
      </div>
      <ContactMap />
    </div>
  );
}