import Projects from "./components/Projects";
import Clients from "./components/Clients";
import ContactForm from "./components/ContactForm";
import Newsletter from "./components/Newsletter";
import Testimonials from "./Testimonials";        // ❌

function App() {
  return (
    <>
      <Projects />
      <Clients />
      <ContactForm />
      <Newsletter />
      <Testimonials />
    </>
  );
}

export default App;
