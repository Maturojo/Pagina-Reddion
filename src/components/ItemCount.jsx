import { useState } from 'react';
import Button from 'react-bootstrap/Button';

function ItemCount({ stock }) {
  const [count, setCount] = useState(1);

  const sumar = () => {
    if (count < stock) setCount(count + 1);
  };

  const restar = () => {
    if (count > 1) setCount(count - 1);
  };

  return (
    <div className="item-count">
      <Button variant="outline-light" onClick={restar}>-</Button>
      <span className="count">{count}</span>
      <Button variant="outline-danger" onClick={sumar}>+</Button>
    </div>
  );
}

export default ItemCount;
