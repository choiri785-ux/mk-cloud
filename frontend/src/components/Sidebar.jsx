
import { NavLink } from "react-router-dom";

function Sidebar() {
  const menu = [
    { name: "Dashboard", path: "/" },
    { name: "Servers", path: "/servers" },
    { name: "Add Server", path: "/add-server" },
  ];

  return (
    <div className="bg-dark text-white p-3" style={{ minHeight: "100vh" }}>
      <h5 className="mb-4">Menu</h5>

      <hr />

      {menu.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === "/"}
          className={({ isActive }) =>
            `d-block text-decoration-none p-2 rounded mb-2 ${
              isActive ? "bg-primary text-white" : "text-white"
            }`
          }
        >
          {item.name}
        </NavLink>
      ))}
    </div>
  );
}

export default Sidebar;

