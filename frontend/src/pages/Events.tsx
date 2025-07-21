import ExploreEvents from "@/components/dashboard/student/ExploreEvents";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";

const EventsPage = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1 pt-24 px-4 md:px-12 lg:px-32 py-8">
      <ExploreEvents />
    </main>
    <Footer />
  </div>
);

export default EventsPage;
