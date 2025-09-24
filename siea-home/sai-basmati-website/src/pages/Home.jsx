import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// Import required modules
import { Pagination, Navigation } from "swiper/modules";

import PriceTable from "../components/PriceTable";
import Products from "./Products";
import PriceTrends from "./PriceTrends";
import About from "./About";
import Feedback from "./Feedback";
import Contact from "../components/Contact";
import Service from "../components/Service";

import video1 from "../assets/siea1.mp4";
import video2 from "../assets/siea2.mp4";

export default function Home() {
  return (
    <>
      {/* Hero Section with Glass Background */}
      <section className="relative tw-text-yellow-600 tw-py-16">
        <div className="container">
          <div className="row align-items-center gy-4 tw-bg-white/10 tw-backdrop-blur-md tw-rounded-2xl tw-shadow-lg tw-p-8">
            <div className="col-lg-6">
              <h1 className="tw-text-4xl tw-font-bold tw-leading-tight">
                Basmati Prices & Export — Pure, Fresh, Trusted Rice From India
              </h1>
              <p className="tw-mt-3 tw-text-yellow-600/90">
                Trusted by buyers worldwide for 1121, Pusa, and more — with
                transparent pricing and quality certifications.
              </p>
              <div className="tw-mt-5 tw-flex tw-gap-3">
                <Link to="/products" className="btn btn-light">
                  See Prices
                </Link>
                <Link to="/feedback" className="btn btn-outline-light">
                  Feedback
                </Link>
              </div>
            </div>

            {/* Video Carousel */}
            <div className="col-lg-6">
              <Swiper
                modules={[Pagination, Navigation]}
                pagination={{ clickable: true }}
                navigation={true}
                loop={true}
                className="tw-rounded-2xl tw-shadow-2xl tw-border tw-border-white/20"
              >
                <SwiperSlide>
                  <video
                    src={video1}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="tw-rounded-2xl tw-w-full tw-h-[320px] tw-object-cover tw-shadow-[0_0_20px_rgba(255,215,0,0.7)]"
                  />
                </SwiperSlide>
                <SwiperSlide>
                  <video
                    src={video2}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="tw-rounded-2xl tw-w-full tw-h-[320px] tw-object-cover tw-shadow-[0_0_20px_rgba(255,215,0,0.7)]"
                  />
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="tw-my-12">
        <div className="container tw-bg-white/10 tw-backdrop-blur-lg tw-rounded-2xl tw-shadow-md tw-p-8">
          <About />
        </div>
      </section>

      {/* Products Section */}
      <section className="tw-my-12">
        <div className="container tw-bg-white/10 tw-backdrop-blur-lg tw-rounded-2xl tw-shadow-md tw-p-8">
          <Products />
        </div>
      </section>

      {/* Price Table Section */}
      <section className="tw-py-6">
        <div className="container tw-bg-white/10 tw-backdrop-blur-md tw-rounded-2xl tw-shadow-lg tw-p-8">
          <h2 className="tw-text-2xl tw-font-semibold tw-mb-4">
            Today’s Spot Prices (Sample Data)
          </h2>
          <PriceTable compact />
          <div>
            <Link to="/prices" className="btn btn-primary">
              Go to full prices
            </Link>
          </div>
        </div>
      </section>

      {/* Price Trends Section */}
      <section className="tw-my-12">
        <div className="container tw-bg-white/10 tw-backdrop-blur-lg tw-rounded-2xl tw-shadow-md tw-p-8">
          <PriceTrends />
        </div>
      </section>

      {/* Services Section */}
      <section className="tw-my-12">
        <div className="container tw-bg-white/10 tw-backdrop-blur-lg tw-rounded-2xl tw-shadow-md tw-p-8">
          <Service />
        </div>
      </section>

      {/* Contact and Feedback Section */}
      <section id="contact-feedback" className="tw-my-12">
        <div className="container tw-bg-white/10 tw-backdrop-blur-lg tw-rounded-2xl tw-shadow-md tw-p-8">
          <h2 className="tw-text-3xl tw-font-bold tw-text-center tw-text-yellow-400 tw-mb-8">
            Get in Touch
          </h2>
          <div className="tw-grid tw-grid-cols-1 lg:tw-grid-cols-2 tw-gap-8">
            <div>
              <div className="tw-bg-black/20 tw-p-6 tw-rounded-lg">
                <Contact />
              </div>
            </div>
            <div>
              <div className="tw-bg-black/20 tw-p-6 tw-rounded-lg">
                <Feedback />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}