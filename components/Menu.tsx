import React, { useState, useEffect, useRef } from 'react';
import type { MenuItem } from '../types';
import SectionTitle from './SectionTitle';

const menuItems: MenuItem[] = [
  {
    name: 'Velvet Espresso',
    description: 'A rich, intense shot with a thick crema and notes of dark chocolate and toasted almond.',
    price: '$3.50'
  },
  {
    name: 'Gilded Latte',
    description: 'Our signature latte, perfectly balanced with silky steamed milk and a hint of caramel.',
    price: '$5.00'
  },
  {
    name: 'Spiced Cold Brew',
    description: 'Slow-steeped for 24 hours, infused with cinnamon and star anise for a bold, refreshing taste.',
    price: '$5.50'
  },
    {
    name: 'Mocha Royale',
    description: 'Decadent Ghirardelli chocolate blended with our classic espresso and topped with whipped cream.',
    price: '$5.75'
  },
];

const MenuItemCard: React.FC<{ item: MenuItem; index: number }> = ({ item, index }) => {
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
      { threshold: 0.1 }
    );

    if (cardRef.current) observer.observe(cardRef.current);

    return () => {
      cardRef.current && observer.unobserve(cardRef.current);
    };
  }, []);

  const delay = index * 100;

  return (
    <div
      ref={cardRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-500 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="border border-brand-brown-900/50 bg-brand-brown-900 p-6 rounded-lg transition-all duration-300 hover:border-brand-gold hover:shadow-2xl transform hover:-translate-y-2 h-full">
        <div className="flex justify-between items-baseline">
          <h4 className="text-xl font-serif font-bold text-brand-cream-100">{item.name}</h4>
          <p className="text-lg font-semibold text-brand-gold">{item.price}</p>
        </div>
        <p className="text-brand-cream-200 mt-2 text-base">{item.description}</p>
      </div>
    </div>
  );
};


const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-brand-brown-900">
      <div className="container mx-auto px-6">
        <SectionTitle title="From Our Baristas" subtitle="Handcrafted Perfection" />
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {menuItems.map((item, index) => (
            <MenuItemCard key={item.name} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;