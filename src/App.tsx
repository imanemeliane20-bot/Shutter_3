
import { Route, Routes } from "react-router-dom"
import  { Navbar }  from "./components/Navbar"
import Hero from "./Hero/Hero"
import Footer from "./components/Footer"
import Portfolio from "./Portfolio/Portfolio"
import Services from "./Services/Services"
import Contact from "./Contact/Contact"
import Blog from "./Blog/Blog"
import BlogPost from "./Blog/BlogPost"

const App = () => {
  return (
    <div className="bg-bg text-primary">
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />


      </Routes>
      <Footer />
    </div>
  )
}

export default App