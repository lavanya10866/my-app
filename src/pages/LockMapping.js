import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function LockMapping() {
  const [locks, setLocks] = useState([]);
  const [lockName, setLockName] = useState("");

  useEffect(() => {
    fetchLocks();
  }, []);

  const fetchLocks = () => {
    axios.get("http://localhost:5000/locks")
      .then(res => setLocks(res.data));
  };

  const addLock = () => {
    axios.post("http://localhost:5000/locks", { name: lockName })
      .then(() => {
        setLockName("");
        fetchLocks();
      });
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h3>Lock Mapping</h3>

        <input
          className="form-control mb-2"
          placeholder="Lock Name"
          value={lockName}
          onChange={(e) => setLockName(e.target.value)}
        />

        <button className="btn btn-success" onClick={addLock}>
          Add Lock
        </button>

        <ul className="list-group mt-3">
          {locks.map((l, i) => (
            <li key={i} className="list-group-item">
              {l.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default LockMapping;