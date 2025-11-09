import NavbarMinimal from './components/NavbarMinimal';
import Hero from './components/Hero';
import Section from './components/Section';
import './index.css'

function App() {
  return (
    <>
      <NavbarMinimal />
      <Hero />
      <Section 
        title="Diseño. Tecnología. Marca."
        text="Exploramos la fusión entre estética y precisión. Reddion busca convertir cada prenda y objeto en una experiencia visual y táctil."
      />
      <Section 
        title="Hecho en Mar del Plata 🇦🇷"
        text="Indumentaria estampada, accesorios y grabados únicos. Cada pieza, un experimento."
      />
      <Section 
        title="Próximamente..."
        text="Una nueva generación de productos personalizados está en camino."
      />
    </>
  );
}

export default App;
