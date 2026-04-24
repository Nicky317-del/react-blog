import { useApp } from "../context/AppContext";
import StudentListItem from "../components/StudentListItem";
import { useNavigate } from "react-router-dom";

const Students = () => {

  const { students, orders, snacks, loading } = useApp();
  const navigate = useNavigate();

  if (loading) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1>Students</h1>

      {students.length === 0 ? (
        <p>No students available</p>
      ) : (
        students.map(s => (
          <StudentListItem
            key={s.id}
            student={s}
            orders={orders}
            snacks={snacks}
            onView={(id) => navigate(`/students/${id}`)}
          />
        ))
      )}
    </div>
  );
};

export default Students;