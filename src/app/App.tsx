import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ServicesPage } from './components/ServicesPage';
import { CoursesSection } from './components/CoursesSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CoursePage } from './components/CoursePage';
import { CoursesPage } from './components/CoursesPage';
import { InvestmentTypesPage } from './components/InvestmentTypesPage';
import { EnrollmentModal } from './components/EnrollmentModal';
import { LoginModal } from './components/LoginModal';
import { PrivacyPolicy } from './components/PrivacyPolicy';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [isEnrollmentModalOpen, setIsEnrollmentModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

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

  const handleCoursesPageClick = () => {
    setCurrentPage('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnrollClick = () => {
    setIsEnrollmentModalOpen(true);
  };

  const handleLoginClick = () => {
    setIsLoginModalOpen(true);
  };

  const handlePrivacyClick = () => {
    setCurrentPage('privacy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInvestmentTypesClick = () => {
    setCurrentPage('investment-types');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServicesClick = () => {
    setCurrentPage('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {currentPage === 'home' ? (
        <>
          <Header onEnrollClick={handleEnrollClick} onLoginClick={handleLoginClick} onCoursesClick={handleCoursesPageClick} onInvestmentTypesClick={handleInvestmentTypesClick} onServicesClick={handleServicesClick} />
          <main>
            <HeroSection onEnrollClick={handleEnrollClick} />
            <CoursesSection onCourseClick={handleCourseClick} onSeeAllClick={handleCoursesPageClick} />
            <ServicesSection />
            <AboutSection />
            <ContactSection />
          </main>
          <Footer onPrivacyClick={handlePrivacyClick} />
          <EnrollmentModal
            isOpen={isEnrollmentModalOpen}
            onClose={() => setIsEnrollmentModalOpen(false)}
          />
          <LoginModal
            isOpen={isLoginModalOpen}
            onClose={() => setIsLoginModalOpen(false)}
          />
        </>
      ) : currentPage === 'privacy' ? (
        <PrivacyPolicy onBack={handleBackToHome} />
      ) : currentPage === 'courses' ? (
        <>
          <Header onEnrollClick={handleEnrollClick} onLoginClick={handleLoginClick} onCoursesClick={handleCoursesPageClick} onInvestmentTypesClick={handleInvestmentTypesClick} onServicesClick={handleServicesClick} />
          <CoursesPage onCourseClick={handleCourseClick} onBack={handleBackToHome} />
          <Footer onPrivacyClick={handlePrivacyClick} />
          <LoginModal
            isOpen={isLoginModalOpen}
            onClose={() => setIsLoginModalOpen(false)}
          />
        </>
      ) : currentPage === 'investment-types' ? (
        <>
          <Header onEnrollClick={handleEnrollClick} onLoginClick={handleLoginClick} onCoursesClick={handleCoursesPageClick} onInvestmentTypesClick={handleInvestmentTypesClick} onServicesClick={handleServicesClick} />
          <InvestmentTypesPage onBack={handleBackToHome} />
          <Footer onPrivacyClick={handlePrivacyClick} />
          <LoginModal
            isOpen={isLoginModalOpen}
            onClose={() => setIsLoginModalOpen(false)}
          />
        </>
      ) : currentPage === 'services' ? (
        <>
          <Header onEnrollClick={handleEnrollClick} onLoginClick={handleLoginClick} onCoursesClick={handleCoursesPageClick} onInvestmentTypesClick={handleInvestmentTypesClick} onServicesClick={handleServicesClick} />
          <ServicesPage onBack={handleBackToHome} />
          <Footer onPrivacyClick={handlePrivacyClick} />
          <LoginModal
            isOpen={isLoginModalOpen}
            onClose={() => setIsLoginModalOpen(false)}
          />
        </>
      ) : (
        <>
          <Header onEnrollClick={handleEnrollClick} onLoginClick={handleLoginClick} onCoursesClick={handleCoursesPageClick} onInvestmentTypesClick={handleInvestmentTypesClick} onServicesClick={handleServicesClick} />
          <CoursePage courseId={selectedCourseId} onBack={handleBackToHome} />
          <Footer onPrivacyClick={handlePrivacyClick} />
          <LoginModal
            isOpen={isLoginModalOpen}
            onClose={() => setIsLoginModalOpen(false)}
          />
        </>
      )}
    </div>
  );
}