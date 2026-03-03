import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CoursesSection } from './components/CoursesSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CoursePage } from './components/CoursePage';
import { EnrollmentModal } from './components/EnrollmentModal';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [isEnrollmentModalOpen, setIsEnrollmentModalOpen] = useState(false);

  const handleCourseClick = (courseId) => {
    setSelectedCourseId(courseId);
    setCurrentPage('course');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedCourseId('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnrollClick = () => {
    setIsEnrollmentModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {currentPage === 'home' ? (
        <>
          <Header onEnrollClick={handleEnrollClick} />
          <main>
            <HeroSection onEnrollClick={handleEnrollClick} />
            <CoursesSection onCourseClick={handleCourseClick} />
            <AboutSection />
            <ContactSection />
          </main>
          <Footer />
          <EnrollmentModal
            isOpen={isEnrollmentModalOpen}
            onClose={() => setIsEnrollmentModalOpen(false)}
          />
        </>
      ) : (
        <>
          <Header onEnrollClick={handleEnrollClick} />
          <CoursePage courseId={selectedCourseId} onBack={handleBackToHome} />
          <Footer />
        </>
      )}
    </div>
  );
}
