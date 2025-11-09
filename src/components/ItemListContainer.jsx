import '../css/ItemListContainer.css'


function ItemListContainer({ mensaje }) {
  return (
    <div  className="item-list-container container-3d fade-in"  >
      <h1>{mensaje}</h1>
      <p>Indumentaria estampada hecha en Mar del Plata 🇦🇷</p>
    </div>
  );
}

export default ItemListContainer;
