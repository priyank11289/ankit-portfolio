import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);

      // Active link logic
      const sections = document.querySelectorAll('section[id]');
      let current = 'home';
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        if (window.scrollY >= sectionTop - 120) {
          current = section.getAttribute('id') || 'home';
        }
      });
      setActiveLink(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Achievements', href: '#achievements', id: 'achievements' },
    { name: 'Blog', href: '#blog', id: 'blog' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar" role="banner">
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" aria-label="CA Ankit Shrivastava - Home">
          CA Ankit Shrivastava
        </a>
        
        <nav className="navbar-nav" role="navigation" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`navbar-link ${activeLink === link.id ? 'active' : ''}`}
              aria-label={link.name}
              onClick={closeMobileMenu}
            >
              {link.name}
            </a>
          ))}
        </nav>
        
        <button 
          className={`navbar-toggle ${isMobileMenuOpen ? 'active' : ''}`} 
          id="navbarToggle" 
          aria-label="Toggle navigation menu" 
          aria-expanded={isMobileMenuOpen}
          onClick={toggleMobileMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
      
      <nav className={`navbar-mobile ${isMobileMenuOpen ? 'open' : ''}`} id="navbarMobile" role="navigation" aria-label="Mobile navigation">
        {navLinks.map((link) => (
          <a key={link.id} href={link.href} className="navbar-link" onClick={closeMobileMenu}>
            {link.name}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Navbar;
