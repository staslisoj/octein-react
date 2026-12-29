import logo from './logo.svg';
import './App.css';
import Menu from "./Menu.jsx"
import Showcase from "./Showcase.jsx"
import Services from "./Services.jsx"
import Designers from "./Designers.jsx"
import Packages from "./Packages.jsx"
import Contact from "./Contact.jsx"
import Footer from "./Footer.jsx"

function App() {
  return (
  <>
  <Menu/>
    <div className="main">
      <h1>Interior Design</h1>
      <Showcase/>
      <Services/>
      <Designers/>
      <Packages/>
      <Contact/>
      <Footer/>
    </div>
  </>
  );
}

export default App;
