
import Header from "./components/Header";
import Profile from "./components/Profile";
import StudentCard from "./components/StudentCard";
import Footer from "./components/Footer";
import "./App.css";
function App() {
  return (
    <div>
      <Header />

      <Profile
        name="Your Name"
        education="BS Computer Science"
        skills="HTML, CSS, JavaScript, React"
      />

      <h2>Our Students</h2>

      <StudentCard
        name="Ayesha"
        education="BS Computer Science"
        skills="HTML, CSS"
      />

      <StudentCard
        name="Ali"
        education="Intermediate"
        skills="JavaScript, React"
      />

      <StudentCard
        name="Sara"
        education="BS Information Technology"
        skills="Python, SQL"
      />

      <Footer />
    </div>
  );
}

export default App;
