import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";

import Navbar from "./components/Navbar";
import Snacks from "./pages/Snacks";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";
import CreateStudent from "./pages/CreateStudent";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>

        <Navbar />

        <Routes>
          <Route path="/" element={<Snacks />} />
          <Route path="/students" element={<Students />} />
          <Route path="/students/:id" element={<StudentDetails />} />
          <Route path="/create" element={<CreateStudent />} />
        </Routes>

      </BrowserRouter>
    </AppProvider>
  );
}

export default App;