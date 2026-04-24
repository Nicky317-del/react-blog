import { useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";

const StudentDetails = () => {

  const { id } = useParams();
  const { students, orders, snacks } = useApp();

  const student = students.find(s => s.id == id);
  const studentOrders = orders.filter(o => o.studentId == id);

  return (
    <div className="container">
      <h2>{student?.name}</h2>
      <p>Referral Code: {student?.referralCode}</p>

      <h3>Orders</h3>

      {studentOrders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        studentOrders.map(o => {
          const snack = snacks.find(s => s.id == o.snackId);

          return (
            <div key={o.id} className="card">
              <p>{snack?.name}</p>
              <p>Quantity: {o.quantity}</p>
              <p>Amount: ₹{snack?.price * o.quantity}</p>
            </div>
          );
        })
      )}
    </div>
  );
};

export default StudentDetails;