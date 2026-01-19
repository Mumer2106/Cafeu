import React from 'react';
import { HashRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Header from './Components/Header';
import HomePage from './Components/Home/HomePage';
import AboutUs from './Components/AboutUs/AboutuS';
import MenuPage from './Components/Menu/Menu';
import Blog from './Components/Blog/Blog';
import Contact from './Components/Contact/Contact';
import FAQs from './Components/FAQs/FAQs';
import Gallery from './Components/Gallery/Gallery';
import Services from './Components/Services/Services';
import Team from './Components/Team/Team';
import SearchResults from './Components/SearchResults';
import BlogDetail from './Components/Blog/BlogDetail';
import ServiceDetail from './Components/Services/ServiceDetail';
import Footer from './Components/Footer';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
        <Route path="/team" element={<Team />} />
        <Route path="/search" element={<SearchResults />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
