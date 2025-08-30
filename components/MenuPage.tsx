import React, { useState, useEffect, useRef } from 'react';
import Header from './Header';
import Footer from './Footer';
import { mainCourses, snacks, beverageImages, beverages } from '../data/menuData';

// Reusable hook for observing elements
const useIntersectionObserver = (options: IntersectionObserverInit) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        elementRef.current && observer.unobserve(elementRef.current);
      }
    }, options);

    if (elementRef.current) observer.observe(elementRef.current);

    return () => {
      elementRef.current && observer.unobserve(elementRef.current);
    };
  }, [options]);

  return { elementRef, isVisible };
};

const MenuCategory: React.FC<{ title: string }> = ({ title }) => {
  const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.1 });
  return (
    <div
      ref={elementRef}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <h2 className="text-4xl font-serif text-brand-cream-100 mb-4 pb-2 border-b-2 border-brand-gold/30">{title}</h2>
    </div>
  );
};

interface MenuItemProps {
  name: string;
  description: string;
  price: string;
  index: number;
}

const MenuItem: React.FC<MenuItemProps> = ({ name, description, price, index }) => {
    const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.1 });
    return (
        <div 
            ref={elementRef}
            style={{ transitionDelay: `${index * 100}ms` }}
            className={`py-4 grid grid-cols-3 gap-4 transition-all duration-500 ease-out ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
        >
            <div className="col-span-2">
                <h3 className="text-xl font-serif font-bold text-brand-cream-100">{name}</h3>
                <p className="text-brand-cream-200 text-sm mt-1">{description}</p>
            </div>
            <div className="text-right">
                <p className="text-xl font-semibold text-brand-gold">{price}</p>
            </div>
        </div>
    );
};

interface MenuImageItemProps {
    name: string;
    description: string;
    price: string;
    image: string;
    index: number;
}

const MenuImageItem: React.FC<MenuImageItemProps> = ({ name, description, price, image, index }) => {
    const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <div
            ref={elementRef}
            style={{ transitionDelay: `${index * 150}ms` }}
            className={`flex flex-col text-center transition-all duration-700 ease-out ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
        >
            <div className="overflow-hidden rounded-lg shadow-2xl mb-4">
                <img src={image} alt={name} className="w-full h-64 object-cover transform hover:scale-105 transition-transform duration-500" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-brand-cream-100">{name}</h3>
            <p className="text-brand-cream-200 mt-1 flex-grow">{description}</p>
            <p className="text-2xl font-semibold text-brand-gold mt-3">{price}</p>
        </div>
    );
};

const MenuPage: React.FC = () => {
  return (
    <div className="bg-brand-brown-900 text-brand-cream-100 font-sans antialiased bg-grain-texture">
      <Header />
      <main className="pt-24">
        <section id="menu-full" className="py-16">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <h1 className="text-5xl md:text-7xl font-serif font-extrabold text-white leading-tight drop-shadow-lg">
                    Our Menu
                </h1>
                <div className="w-32 h-1 bg-brand-gold mx-auto mt-4"></div>
            </div>

            <div className="max-w-4xl mx-auto space-y-16">
              <div>
                <MenuCategory title="Main Course" />
                <div className="grid md:grid-cols-2 gap-x-12">
                    {mainCourses.map((item, index) => <MenuItem key={item.name} {...item} index={index} />)}
                </div>
              </div>

              <div>
                <MenuCategory title="Snacks" />
                <div className="grid md:grid-cols-2 gap-x-12">
                    {snacks.map((item, index) => <MenuItem key={item.name} {...item} index={index} />)}
                </div>
              </div>
              
              <div>
                <MenuCategory title="Beverages" />
                <div className="grid md:grid-cols-3 gap-12 my-12">
                    {beverageImages.map((item, index) => <MenuImageItem key={item.name} {...item} index={index} />)}
                </div>
                <div className="grid md:grid-cols-2 gap-x-12">
                    {beverages.map((item, index) => <MenuItem key={item.name} {...item} index={index + beverageImages.length} />)}
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MenuPage;