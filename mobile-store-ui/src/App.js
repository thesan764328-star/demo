import './App.css';
function App() {
  const clickMeAlert = () => {
    alert("Button clicked ! Welcome to React");
  };
    const helloAlert = () => {
      alert("Thank you for using react!");
    };
    return (
      <div className="page">
      <header className="header">
        <h2>My React Website</h2>
      </header>
      
      <div className="container">
      <div className="card">
        <h1>React app</h1>
        <p>Green Blue Gradient background design </p>
        <button className="btn" onclick={clickMeAlert}>click me</button>
        <button className="btn hello" onclick={helloAlert}>say hello</button>
        </div>
      </div>
      <footer className="footer">
        <p>2026 react app| all rights reserved</p>
      </footer>
      </div>
    );
    }

export default App;
