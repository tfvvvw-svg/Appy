import Navbar from "./components/navbar/Navbar.jsx";
import { navbarList } from "./mock/index.js";
import "./App.css";
import Header from "./components/header/Header.jsx";
import { info } from "./mock/header.js";
import Banner from "./components/banner/Banner.jsx";
import Footer from "./components/footer/Footer.jsx";
import End from "./components/end/End.jsx";
import { end } from "./mock/end.js";
function App() {
  return (
    <div>
      <Navbar items={navbarList} />
      <Header />
      <Banner items={info} />
      <Footer />
      <End items={end} />
    </div>
  );
}

export default App;
