'use client';
import Link from "next/link";
import { useLanguage } from './LanguageContext';
import { translations } from '../translations';
import { useEffect, useState } from 'react';

export default function Footar(){  
  const { language } = useLanguage();
  const [isLoaded, setIsLoaded] = useState(false);
  const t = translations[language];
  
  useEffect(() => {
    if (t && t.footer) {
      setIsLoaded(true);
    }
  }, [t]);
    return(
        <>
        {isLoaded ? (
          <footer className="bg-gray-900 text-white pt-16 pb-6 rounded-t-lg">
            <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          
              {/* Column 1: Company Info */}
              <div>
                <h4 className="text-orange-500 font-bold mb-3">{t.footer.company.title}</h4>
                <p className="text-gray-400">{t.footer.company.description}</p>
              </div>
          
              {/* Column 2: Products / Projects */}
              <div>
                <h4 className="text-orange-500 font-bold mb-3">{t.footer.products.title}</h4>
                <ul className="space-y-2">
                  {t.footer.products.items.map((item, index) => (
                    <li key={index}><Link href='/products' className="hover:text-orange-400 transition">{item}</Link></li>
                  ))}
                </ul>
              </div>
          
              {/* Column 3: Email then Phone */}
              <div>
                <h4 className="text-orange-500 font-bold mb-3">{t.footer.contact.email.title}</h4>
                <p>📧 {t.footer.contact.email.address}</p>
                <div className="mt-4">
                  <h4 className="text-orange-500 font-bold mb-2">{t.footer.contact.phone.title}</h4>
                  <ul className="space-y-1">
                    {t.footer.contact.phone.numbers.map((number, index) => (
                      <li key={index}>📞 {number}</li>
                    ))}
                  </ul>
                </div>
              </div>
          
              {/* Column 4: Info Navigation */}
              <div>
                <h4 className="text-orange-500 font-bold mb-3">{t.footer.navigation.title}</h4>
                <ul className="space-y-2">
                  {t.footer.navigation.links.map((link, index) => (
                    <li key={index}><Link href={link.url} className="hover:text-orange-400 transition">{link.text}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
          
            {/* Bottom Row */}
            <div className="mt-10 text-center text-gray-400 text-sm">
              {t.footer.copyright}
            </div>
          </footer>
        ) : (
          <footer className="bg-gray-900 text-white pt-16 pb-6 rounded-t-lg">
            <div className="container mx-auto px-4 text-center">
              <p className="text-gray-400">Loading...</p>
            </div>
          </footer>
        )}
        </>
    )
}