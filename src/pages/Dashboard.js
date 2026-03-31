import Sidebar from "../components/Sidebar";
import "../CSS/Dashboard.css";

function Dashboard() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="main-content">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4>Dashboard</h4>
          <div className="text-end">
            <small>Good morning, Leo</small>
            <br />
            <small className="text-muted">11 September 2025, 11:49 am</small>
          </div>
        </div>

        {/* Top Cards */}
        <div className="row g-3">
          <div className="col-md-2">
            <div className="card-box blue">
              <p>TOTAL ASSETS</p>
              <h2>0</h2>
            </div>
          </div>

          <div className="col-md-2">
            <div className="card-box green">
              <p>TOTAL LOCATIONS</p>
              <h2>1</h2>
            </div>
          </div>

          <div className="col-md-2">
            <div className="card-box orange">
              <p>TOTAL ACCESS</p>
              <h2>0</h2>
            </div>
          </div>

          <div className="col-md-2">
            <div className="card-box pink">
              <p>TOTAL USERS</p>
              <h2>7</h2>
            </div>
          </div>

          <div className="col-md-2">
            <div className="card-box dark">
              <p>TOTAL LOCK GROUPS</p>
              <h2>0</h2>
            </div>
          </div>

          <div className="col-md-2">
            <div className="card-box purple">
              <p>TOTAL USER GROUPS</p>
              <h2>0</h2>
            </div>
          </div>
        </div>

        {/* Bottom Panels */}
        <div className="row mt-4 g-3">
          <div className="col-md-4">
            <div className="panel">
              <h6>ASSETS IN STOCK</h6>
              <div className="empty">No Assets</div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="panel">
              <h6>HIGHEST LOCK OPENINGS (LAST 7 DAYS)</h6>
              <div className="empty">No data</div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="panel">
              <h6>LOCK STATUS COUNT</h6>
              <div className="empty">No data</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;