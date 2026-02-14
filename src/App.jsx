import ColorPicker from "./color-picker.jsx";
import {Navbar} from "./nav-bar.jsx";

function App() {
  
  return (
    <>
      <div className="page-wrapper">
        <Navbar />
        <main className="page-main">
          <ColorPicker/>
        </main>
        {/* <footer className="footer">
          <p>
            {"ColorKit"}
            <span className="footer-divider">{"/"}</span>
            {"Built for video editors"}
          </p>
        </footer> */}
       </div>
    </>
  )
}

export default App
