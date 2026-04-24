const StudentListItem = ({ student, orders, snacks, onView }) => {

  const totalSpent = orders
    .filter(o => o.studentId === student.id)
    .reduce((sum, o) => {
      const snack = snacks.find(s => s.id === o.snackId);
      return sum + (snack?.price || 0) * o.quantity;
    }, 0);

  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p>Referral Code: {student.referralCode}</p>
      <p>Total Spent: ₹{totalSpent}</p>

      <button onClick={() => onView(student.id)}>
        View Details
      </button>
    </div>
  );
};

export default StudentListItem;