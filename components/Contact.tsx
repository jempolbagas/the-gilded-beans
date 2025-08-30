import React, { useState, useEffect, useRef } from 'react';
import SectionTitle from './SectionTitle';

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const contactInfo = [
  {
    icon: LocationIcon,
    title: 'Address',
    details: '123 Vintage Lane<br />Metropolis, ST 12345',
  },
  {
    icon: ClockIcon,
    title: 'Hours',
    details: 'Mon - Fri: 7am - 7pm<br />Sat - Sun: 8am - 6pm',
  },
  {
    icon: MailIcon,
    title: 'Contact',
    details: 'hello@gildedbean.com<br />(555) 123-4567',
  },
];

const AnimatedContactCard: React.FC<{ children: React.ReactNode; index: number }> = ({ children, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          cardRef.current && observer.unobserve(cardRef.current);
        }
      },
      { threshold: 0.2 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => {
      cardRef.current && observer.unobserve(cardRef.current);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      style={{ transitionDelay: `${index * 150}ms` }}
      className={`transition-all duration-500 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {children}
    </div>
  );
};


const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-brand-brown-900">
      <div className="container mx-auto px-6">
        <SectionTitle title="Visit Us" subtitle="We're Waiting For You" />
        <div className="grid md:grid-cols-3 gap-12 text-center max-w-5xl mx-auto">
          
          {contactInfo.map((info, index) => (
            <AnimatedContactCard key={info.title} index={index}>
              <div className="flex flex-col items-center">
                <info.icon />
                <h4 className="text-2xl font-serif font-bold mt-4 mb-2 text-brand-cream-100">{info.title}</h4>
                <p className="text-brand-cream-200" dangerouslySetInnerHTML={{ __html: info.details }} />
              </div>
            </AnimatedContactCard>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Contact;