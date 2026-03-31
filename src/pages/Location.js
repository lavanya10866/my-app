import Sidebar from "../components/Sidebar";
import "../CSS/Location.css";

function Locations() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="main-content d-flex">
        {/* LEFT PANEL */}
        <div className="location-list">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h6>Locations</h6>
            <button className="btn btn-sm btn-light">+</button>
          </div>

          <input
            className="form-control mb-3"
            placeholder="Enter search term"
          />

          <div className="location-item active">
            <div className="circle">R</div>
            <div>
              <strong>R S Puram</strong>
              <div className="text-muted small">Coimbatore</div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="location-content">
          {/* Header */}
          <h5>R S Puram</h5>

          {/* Tabs */}
          <div className="tabs">
            <span className="active">Lock Mapping</span>
            <span>Lock Group</span>
            <span>Geofence</span>
            <span>Gateway Mapping</span>
          </div>

          {/* Table Card */}
          <div className="table-card">
            <div className="d-flex justify-content-between mb-2">
              <h6>Lock Mapping</h6>

              <div className="d-flex gap-2">
                <button className="btn btn-sm btn-info text-white">
                  + Lock Mapping
                </button>
                <input
                  className="form-control form-control-sm"
                  placeholder="Search"
                />
              </div>
            </div>

            {/* Table */}
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>S.NO</th>
                  <th>LOCK NAME</th>
                  <th>ASSET MARKING</th>
                  <th>LOCK TYPE</th>
                  <th>BATTERY %</th>
                  <th>LAST COMMUNICATED</th>
                  <th>CREATED BY</th>
                  <th>ACT</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan="8" className="text-center text-muted">
                    No results found
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Locations;