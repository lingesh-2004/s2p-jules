import PublicMentors from "@/components/dashboard/student/PublicMentors";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";

const MentorsPage = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1 pt-24 px-4 md:px-12 lg:px-32 py-8">
      <PublicMentors />
    </main>
    <Footer />
  </div>
);

export default MentorsPage;
