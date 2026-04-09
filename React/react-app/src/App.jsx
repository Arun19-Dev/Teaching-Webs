import BackgroundParticles from './components/BackgroundParticles';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhatIsReact from './components/WhatIsReact';
import WhyReact from './components/WhyReact';
import HowItWorks from './components/HowItWorks';
import ReactComponents from './components/ReactComponents';
import JSXSection from './components/JSXSection';
import PropsAndState from './components/PropsAndState';
import LifecycleSection from './components/LifecycleSection';
import QuizSection from './components/QuizSection';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <>
      <BackgroundParticles />
      <Navbar />
      <HeroSection />
      <WhatIsReact />
      <WhyReact />
      <HowItWorks />
      <ReactComponents />
      <JSXSection />
      <PropsAndState />
      {/* <LifecycleSection /> */}
      <QuizSection />
      <Footer />
      <ScrollToTop />
    </>
  );
}
