import { useCallback, useState } from 'react';
import { MARQUEE_WORDS } from './constants/gymData';
import {
  CursorGlow,
  DiagonalDivider,
  IntroLoader,
  MarqueeStrip,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import GoalQuiz from './components/GoalQuiz';
import BmiCalorieCalculator from './components/BmiCalorieCalculator';
import WhyAndPrograms from './components/WhyAndPrograms';
import TimetableAndTransformations from './components/TimetableAndTransformations';
import CoachesAndPricing from './components/CoachesAndPricing';
import GalleryAndReviews from './components/GalleryAndReviews';
import FaqAndContact from './components/FaqAndContact';
import Overlays from './components/Overlays';

export default function App() {
  const [prefillInquiry, setPrefillInquiry] = useState(null);

  const handleBookTrial = useCallback((payload) => {
    setPrefillInquiry({ ...payload, timestamp: Date.now() });
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#08080A] text-zinc-100 relative">
      <IntroLoader />
      <ScrollProgressBar />
      <CursorGlow />

      <Header onBookTrial={handleBookTrial} />

      <main>
        <HeroSection onBookTrial={handleBookTrial} />

        <MarqueeStrip words={MARQUEE_WORDS} />

        <GoalQuiz onBookTrial={handleBookTrial} />

        <DiagonalDivider fromSurface="bg-[#08080A]" toSurface="bg-[#0C0C10]" />

        <BmiCalorieCalculator />

        <DiagonalDivider flip fromSurface="bg-[#0C0C10]" toSurface="bg-[#08080A]" />

        <WhyAndPrograms onBookTrial={handleBookTrial} />

        <DiagonalDivider flip fromSurface="bg-[#0C0C10]" toSurface="bg-[#08080A]" />

        <TimetableAndTransformations onBookTrial={handleBookTrial} />

        <DiagonalDivider flip fromSurface="bg-[#0C0C10]" toSurface="bg-[#08080A]" />

        <CoachesAndPricing onBookTrial={handleBookTrial} />

        <DiagonalDivider flip fromSurface="bg-[#0C0C10]" toSurface="bg-[#08080A]" />

        <GalleryAndReviews />

        <DiagonalDivider flip fromSurface="bg-[#0C0C10]" toSurface="bg-[#08080A]" />

        <FaqAndContact prefillInquiry={prefillInquiry} />
      </main>

      <Overlays onBookTrial={handleBookTrial} />
    </div>
  );
}
