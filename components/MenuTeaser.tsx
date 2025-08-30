import React from 'react';
import type { MenuItem } from '../types';
import SectionTitle from './SectionTitle';

const menuItems: MenuItem[] = [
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
    name: 'Velvet Espresso',
    description: 'A rich, intense shot with a thick crema and notes of dark chocolate and toasted almond.',
    price: '$3.50'
  },
    {
    name: 'Mocha Royale',
    description: 'Decadent Ghirardelli chocolate blended with our classic espresso and topped with whipped cream.',
    price: '$5.75'
  },
];

const MenuTeaser: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-brand-brown-900">
      <div className="container mx-auto px-6">
        <SectionTitle title="From Our Baristas" subtitle="Handcrafted Perfection" />
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {menuItems.map((item) => (
            <div key={item.name} className="border border-brand-brown-900/50 bg-brand-brown-900 p-6 rounded-lg transition-all duration-300 hover:border-brand-gold hover:shadow-2xl transform hover:-translate-y-1">
                <div className="flex justify-between items-baseline">
                    <h4 className="text-xl font-serif font-bold text-brand-cream-100">{item.name}</h4>
                    <p className="text-lg font-semibold text-brand-gold">{item.price}</p>
                </div>
                <p className="text-brand-cream-200 mt-2 text-base">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
            <a href="/menu.html" className="bg-brand-gold text-brand-brown-900 font-bold py-3 px-8 rounded-full text-lg hover:bg-opacity-90 transition-all duration-300 shadow-xl transform hover:scale-105 inline-block">
                View The Full Menu
            </a>
        </div>
      </div>
    </section>
  );
};

export default MenuTeaser;