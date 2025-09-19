import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import DataTableComponent from "./components/DTable";
import FooterComponent from "./components/CustFooter";

function App() {
  return (
    <div className="App">
      <h1>HRMPSB ATTENDANCE</h1>
      <div className="date-selector">
        <label for="date">Select Date: </label>
        <input type="date" id="date" name="date" required />
        <button id="refreshBtn" className="refresh-btn">
          🔄 Refresh
        </button>
      </div>
      <DataTableComponent />
      <FooterComponent />
    </div>
  );
}

export default App;
