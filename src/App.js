import "./App.css";

function App() {
  return (
    <div
      className="hero"
      style={{
        backgroundImage:
          "linear-gradient(135deg, rgba(10,10,30,0.85), rgba(0,0,0,0.9)), url('/onepiece.jpg')",
      }}
    >
      <nav className="navbar">
        <h2>StrawHat UI</h2>
        <ul>
          <li>Home</li>
          <li>Features</li>
          <li>Contact</li>
        </ul>
      </nav>

      <div className="content">
        <h1>Build Grand Line Experiences</h1>
        <p>
          A modern React landing page inspired by anime aesthetics.
          Clean UI, smooth layout, and internship-ready design.
        </p>
        <button>Start Your Journey</button>
      </div>
    </div>
  );
}

export default App;