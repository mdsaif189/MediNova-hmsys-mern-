import React from "react";
import Navbar from "../Components/Navbar";
import Backgroundweb from "../Components/Backgroundweb";
import Banner from "../Components/Banner";
import Certification from "../Components/Certification";
import HomeDoctor from "../Components/HomeDoctor";
import { ScrollSection } from "../Components/ScrollReveal";
import Testimonial from "../Components/Testimonial";
import Footer from "../Components/Footer";

export default function Home() {
  return (
    <>
      <Backgroundweb>
        <Navbar />

        <div className="flex flex-col w-full gap-[0.5]">
          <ScrollSection>
            <Banner />
          </ScrollSection>

          <ScrollSection>
            <Certification />
          </ScrollSection>

          <ScrollSection>
            <HomeDoctor />
          </ScrollSection>

          <ScrollSection>
            <Testimonial />
          </ScrollSection>

          <ScrollSection>
            <Footer />
          </ScrollSection>
        </div>
      </Backgroundweb>
    </>
  );
}
