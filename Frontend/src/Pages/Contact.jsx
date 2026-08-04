import Footer from "../Components/Footer";
import ContactPage from "../Components/ContactPage";
import Navbar from "../Components/Navbar";

export default function Contact() {
  return (
    <>
      <div className="bg-gradient-to-l from-[#bca5e6] via-[#e4cffb] to-[#c583ff]">
        <Navbar />
        <ContactPage />
        <Footer />
      </div>
    </>
  );
}
