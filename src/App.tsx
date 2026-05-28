import { BrowserRouter, Routes, Route } from "react-router-dom";

import AuthPage from "./pages/AuthPage";
import HomePage from "./pages/HomePage";
import CreateTaskPage from "./pages/CreateTaskPage";
import WeekPage from "./pages/WeekPage";
import EditTaskPage from "./pages/EditTaskPage";
import ProfilePage from "./pages/ProfilePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/week" element={<WeekPage />}/>
        <Route
  path="/tasks/:id/edit"
  element={<EditTaskPage />}
/>
<Route
  path="/profile"
  element={<ProfilePage />}
/>

        <Route path="/home" element={<HomePage />} />
        <Route path="/create-task" element={<CreateTaskPage />}/>
        
      </Routes>
    </BrowserRouter>
  );
}