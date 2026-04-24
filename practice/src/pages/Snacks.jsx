import { useState } from "react";
import { useApp } from "../context/AppContext";
import SnackCard from "../components/SnackCard";
import OrderModal from "../components/OrderModal";
import { createOrder } from "../services/api";

const Snacks = () => {

  const { snacks, students, orders, loading, fetchData } = useApp();
  const [selectedSnack, setSelectedSnack] = useState(null);

  const handleOrder = async (data) => {
    await createOrder(data);
    fetchData();
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1>Snacks</h1>

      {snacks.map(snack => (
        <SnackCard
          key={snack.id}
          snack={snack}
          orders={orders}
          onOrder={setSelectedSnack}
        />
      ))}

      {selectedSnack && (
        <OrderModal
          snack={selectedSnack}
          students={students}
          onClose={() => setSelectedSnack(null)}
          onSubmit={(data) => {
            handleOrder({
              ...data,
              snackId: selectedSnack.id
            });
            setSelectedSnack(null);
          }}
        />
      )}
    </div>
  );
};

export default Snacks;