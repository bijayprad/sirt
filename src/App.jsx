import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import ResearchJournal from "./pages/ResearchJournal";
import Contact from "./pages/Contact";

// Journal child pages
import JournalLayout from "./pages/Journal/JournalLayout"; // match file name
import Journal1 from "./pages/Journal/Journal";          // match import name
import Editorial from "./pages/Journal/Editorial";
import Guidelines from "./pages/Journal/Guidelines";
import Archieve from "./pages/Journal/Archieve";

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />

          {/* Existing Journal Main Page */}
          <Route path="/research" element={<ResearchJournal />} />

          {/* New Journal Parent Route + Child Routes */}
          <Route path="/journal" element={<JournalLayout />}>
            <Route index element={<Journal1 />} />
            <Route path="editorial" element={<Editorial />} />
            <Route path="guidelines" element={<Guidelines />} />
            <Route path="archieve" element={<Archieve />} />
          </Route>

          <Route path="/contact" element={<Contact />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
