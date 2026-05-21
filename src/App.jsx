import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VisionMission from './components/VisionMission';
import TourCategories from './components/TourCategories';
import CustomTripPlanner from './components/CustomTripPlanner';
import Activities from './components/Activities';
import Accommodation from './components/Accommodation';
import Safety from './components/Safety';
import Feedback from './components/Feedback';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#faf8f3]">
      <Navbar />
      <Hero />
      <VisionMission />
      <TourCategories />
      <CustomTripPlanner />
      <Activities />
      <Accommodation />
      <Safety />
      <Feedback />
      <Contact />
      <Footer />
    </div>
  );
}
