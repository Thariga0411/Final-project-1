import Navbar from "../../components/Navbar";
import Features from "../../components/Features";
import PopularSkills from "../../components/PopularSkills";
import HowItWorks from "../../components/HowItWorks";
import logo from "../../assets/logo.png";
import Statistics from "../../components/Statistics";
import Testimonials from "../../components/Testimonials";
import WhyChoose from "../../components/WhyChoose";
import SkillCategories from "../../components/SkillCategories";
import CTA from "../../components/CTA";
import Footer from "../../components/Footer";
function Home() {
  return (
    <>
      <Navbar />

      <main className="bg-gray-100 min-h-[90vh] flex items-center">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

    {/* Left Section */}
    <div>
      <h1 className="text-5xl md:text-6xl font-bold text-blue-700 leading-tight">
        Learn.
        <br />
        Teach.
        <br />
        Grow Together.
      </h1>

      <p className="mt-6 text-gray-600 text-lg">
        SkillSwap connects passionate learners and mentors to exchange
        knowledge, build friendships, and grow careers.
      </p>

      <div className="mt-8 flex gap-4">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Get Started
        </button>

        <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50">
          Explore Skills
        </button>
      </div>
    </div>

    {/* Right Section */}
    <div className="flex justify-center">
      <img
          src={logo} alt="SkillSwap Logo" 
        alt="Learning"
        className="w-full max-w-md"
      />
    </div>

  </div>
</main>
        
      <Features />
      <PopularSkills/>
      <HowItWorks />
      <Statistics />
      <Testimonials />
      <WhyChoose />
      <SkillCategories />
       <CTA />
       <Footer />
    </>
  );
}

export default Home;