import JoinUsSection from "@/components/sections/JoinUsSection";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";

const JoinUsPage = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1 pt-16">
      <JoinUsSection />
    </main>
    <Footer />
  </div>
);

export default JoinUsPage;
