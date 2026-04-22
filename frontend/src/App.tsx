import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import type { FC } from "react";
import NavBar from "./components/NavBar";
import CreateNote from "./pages/CreateNote";
import UpdateNote from "./pages/UpdateNote";

const App: FC = () => {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route index Component={Home} />
        <Route path="/create_note" Component={CreateNote} />
        <Route path="/update_note/:id" Component={UpdateNote} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
