const SnackCard = ({ snack, orders, onOrder }) => {

  const ordersCount = orders.filter(o => o.snackId === snack.id).length;

  return (
    <div className="card">
      <h3>{snack.name}</h3>
      <p>Price: ₹{snack.price}</p>
      <p>Orders: {ordersCount}</p>

      <button onClick={() => onOrder(snack)}>
        Order
      </button>
    </div>
  );
};

export default SnackCard;