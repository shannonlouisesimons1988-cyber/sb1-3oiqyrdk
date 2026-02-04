import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Home from './pages/Home';
import About from './pages/About';
import Locations from './pages/Locations';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import TMS from './pages/services/TMS';
import Ketamine from './pages/services/Ketamine';
import MDMA from './pages/services/MDMA';
import Depression from './pages/conditions/Depression';
import PTSD from './pages/conditions/PTSD';
import Anxiety from './pages/conditions/Anxiety';
import ChronicPain from './pages/conditions/ChronicPain';
import Tinnitus from './pages/conditions/Tinnitus';
import Testimonials from './pages/Testimonials';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/services/tms" element={<TMS />} />
            <Route path="/services/ketamine" element={<Ketamine />} />
            <Route path="/services/mdma" element={<MDMA />} />
            <Route path="/conditions/depression" element={<Depression />} />
            <Route path="/conditions/ptsd" element={<PTSD />} />
            <Route path="/conditions/anxiety" element={<Anxiety />} />
            <Route path="/conditions/chronic-pain" element={<ChronicPain />} />
            <Route path="/conditions/tinnitus" element={<Tinnitus />} />
          </Routes>
        </main>
        <Footer />
        <BackToTop />
      </div>
    </Router>
  );
}

export default App;
