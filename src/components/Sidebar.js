import { NavLink } from "react-router-dom";
import {
  House,
  GeoAlt,
  Lock,
  Truck,
  Cpu,
  CarFront,
  People,
  Key,
  Layers,
} from "react-bootstrap-icons";

import "../CSS/Sidebar.css";
function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">SELYEK</div>

      <nav className="menu">
        <NavLink to="/dashboard" className="menu-item">
          <House size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/locations" className="menu-item">
          <GeoAlt size={20} />
          <span>Locations</span>
        </NavLink>

        <NavLink to="/access" className="menu-item">
          <Lock size={20} />
          <span>Access</span>
        </NavLink>

        <NavLink to="/trips" className="menu-item">
          <Truck size={20} />
          <span>Trips</span>
        </NavLink>

        <NavLink to="/gateways" className="menu-item">
          <Cpu size={20} />
          <span>Gateways</span>
        </NavLink>

        <NavLink to="/vehicles" className="menu-item">
          <CarFront size={20} />
          <span>Vehicles</span>
        </NavLink>

        <NavLink to="/users" className="menu-item">
          <People size={20} />
          <span>Users</span>
        </NavLink>

        <NavLink to="/keys" className="menu-item">
          <Key size={20} />
          <span>Keys</span>
        </NavLink>

        <NavLink to="/levels" className="menu-item">
          <Layers size={20} />
          <span>Levels</span>
        </NavLink>
      </nav>

      <div className="profile">L</div>
    </div>
  );
}

export default Sidebar;