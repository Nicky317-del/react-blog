import { useForm } from "react-hook-form";
import "../styles/global.css";

const OrderModal = ({ snack, students, onClose, onSubmit }) => {

  const { register, handleSubmit } = useForm();

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>Order {snack.name}</h2>

        <form onSubmit={handleSubmit(onSubmit)}>

          <label>Student</label>
          <select {...register("studentId", { required: true })}>
            <option value="">Select</option>
            {students.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>

          <label>Quantity (1–5)</label>
          <input
            type="number"
            min="1"
            max="5"
            {...register("quantity", { required: true })}
          />

          <div style={{ marginTop: "10px" }}>
            <button type="submit">Order</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default OrderModal;