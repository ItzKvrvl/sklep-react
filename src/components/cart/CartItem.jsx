export default function CartItem({
    item,
    onIncrease,
    onDecrease,
    onRemove
  }) {
    return (
      <div>
        <img
          src={item.image}
          alt={item.title}
          width="80"
        />
  
        <div>
          <h3>{item.title}</h3>
          <p>{item.category}</p>
          <p>{item.price}</p>
        </div>
  
        <div>
          <button onClick={() => onDecrease(item.id)}>
            -
          </button>
  
          <span>{item.quantity}</span>
  
          <button onClick={() => onIncrease(item.id)}>
            +
          </button>
        </div>
  
        <p>
          {item.price * item.quantity}
        </p>
  
        <button
          onClick={() => onRemove(item.id)}
        >
          Usuń
        </button>
      </div>
    );
  }