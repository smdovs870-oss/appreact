import React from "react";
import Header from "./components/Header";
import OverlayMenu from "./components/OverlayMenu";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import Footer from "./components/Footer";
import RestaurantSection from "./components/RestaurantSection";
import MenuSection from "./components/MenuSection";
import BlogSection from "./components/BlogSection";

import "./App.css";

function App() {
  return (
    <div>
      <Header />
      <OverlayMenu />
      <HeroSection />
      <FeaturesSection/>
      <RestaurantSection/>
      <MenuSection/>
      <BlogSection/>
      <Footer/>
    </div>
  );
}

export default App;
