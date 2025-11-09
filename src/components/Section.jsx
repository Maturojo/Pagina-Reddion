import '../css/Section.css'

const Section = ({ title, text }) => {
  return (
    <section className="section-3d fade-in">
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  );
};

export default Section;
