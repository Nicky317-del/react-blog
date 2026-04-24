import { createContext, useContext, useEffect, useState } from "react";
import { getSnacks, getStudents, getOrders } from "../services/api";

const AppContext = createContext();

export const AppProvider = ({ children }) => {

  const [snacks, setSnacks] = useState([]);
  const [students, setStudents] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [snacksData, studentsData, ordersData] = await Promise.all([
        getSnacks(),
        getStudents(),
        getOrders()
      ]);

      setSnacks(snacksData);
      setStudents(studentsData);
      setOrders(ordersData);

    } catch (err) {
      setError("Something went wrong");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <AppContext.Provider
      value={{
        snacks,
        students,
        orders,
        loading,
        error,
        fetchData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);