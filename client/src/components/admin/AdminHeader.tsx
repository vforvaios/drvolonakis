import { Link } from "react-router-dom";

const AdminHeader = () => {
  return (
    <header className="admin-home__header">
      <h1 className="admin-logo">
        <Link to="/admin">ADMIN PANEL</Link>
      </h1>
      <p>Διαχείριση ιατρείου</p>
    </header>
  );
};

export default AdminHeader;
