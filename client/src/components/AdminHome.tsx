import { useNavigate } from "react-router";
import { UserPlus, Search } from "lucide-react";

import "../styles/AdminHome.scss";
import AdminHeader from "./admin/AdminHeader";

const adminActions = [
  {
    title: "ΕΙΣΑΓΩΓΗ ΥΠΗΡΕΣΙΑΣ",
    description: "Προσθήκη νέας υπηρεσίας",
    icon: UserPlus,
    path: "/admin/addservice",
  },
   {
    title: "ΕΥΡΕΣΗ ΥΠΗΡΕΣΙΑΣ",
    description: "Εύρεση υπηρεσίας",
    icon: Search,
    path: "/admin/searchservice",
  },
];

export default function AdminHome() {
  const navigate = useNavigate();

  return (
    <div className="admin-home">
      <AdminHeader />
      <main className="admin-home__content">
        <div className="admin-home__grid">
          {adminActions.map((action) => {
            const Icon = action.icon;

            return (
              <button
                key={action.path}
                type="button"
                className="admin-home__card"
                onClick={() => navigate(action.path)}
              >
                <div className="admin-home__icon">
                  <Icon size={30} />
                </div>

                <div className="admin-home__info">
                  <h2>{action.title}</h2>
                  <p>{action.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
