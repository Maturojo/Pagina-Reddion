import { useEffect, useRef } from 'react';
import '../css/Hero.css';
import logo from '../assets/logo.png';

const Hero = () => {
  const heroRef = useRef(null);
  const lightRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const light = lightRef.current;

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;  
      const y = (e.clientY / innerHeight - 0.5) * 2;

      
      hero.style.transform = `
        rotateY(${x * 20}deg)
        rotateX(${y * -20}deg)
        scale3d(1.05, 1.05, 1.05)
      `;

      
      const lightX = (e.clientX / innerWidth) * 100;
      const lightY = (e.clientY / innerHeight) * 100;
      light.style.background = `radial-gradient(circle at ${lightX}% ${lightY}%, rgba(255,255,255,0.15), transparent 60%)`;
    };

    const resetTransform = () => {
      hero.style.transform = 'rotateY(0deg) rotateX(0deg) scale3d(1,1,1)';
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', resetTransform);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', resetTransform);
    };
  }, []);

  return (
    <section className="hero">
      <div ref={lightRef} className="hero-light"></div>
      <div ref={heroRef} className="hero-content fade-in">
        <img src={logo} alt="Reddion Logo" className="logo" />
        <p>Explorando el diseño, la impresión y la creatividad.</p>
      </div>
    </section>
  );
};

export default Hero;
