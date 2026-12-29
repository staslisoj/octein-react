import logo from './logo.svg';
import './App.css';
import Nav from './components/nav';
import Video from './components/video';
import Character from './components/character';
import Abilites from './components/abilites';
import Special from './components/special';
import Footer from './components/footer';

function App() {
  return (
    <>
      <Nav />
      <main>
        <Video />
        <Character/>
        <Abilites/>
        <Special/>
        <Footer/>
      </main>
    </>
  );
}

export default App;
