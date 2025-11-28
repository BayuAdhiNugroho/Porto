import './App.css'
import dataMahasiswa from './data/dataMahasiswa.json';
import Profile from './components/Profile';
import Skills from "./components/Skills";
import Experiences from "./components/Experiences";
import Contact from "./components/Contact";


function App() {
  return (
    <div className="app-container">
      <div className="content-wrapper">
        <Profile data={dataMahasiswa.profile} />
        <Skills data={dataMahasiswa.skills} />
        <Experiences data={dataMahasiswa.experiences} />
        <Contact data={dataMahasiswa.contact} />
      </div>
    </div>

  )
}

export default App;
