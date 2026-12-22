import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Pencil,
  Loader2,
  Music,
  X,
  Plus,
  Trash2,
} from "lucide-react";
import { getAdminServices, deleteService } from "@/services/services";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import "./SearchService.scss";
import AdminHeader from "./AdminHeader";

const SearchService = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin_services"],
    queryFn: getAdminServices,
    refetchOnWindowFocus: false,
  });

  const { mutate: deleteServiceMutate, isPending: isDeleting } = useMutation({
    mutationFn: (id: number) => deleteService(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin_services"],
      });

      queryClient.invalidateQueries({
        queryKey: ["active-services"],
      });

      alert("Η υπηρεσία διαγράφηκε επιτυχώς!");
    },

    onError: (error) => {
      alert(error.message || "Αποτυχία διαγραφής υπηρεσίας.");
    },
  });

  const handleDelete = (id: number, slug: string) => {
    const confirmed = window.confirm(
      `Είσαι σίγουρος ότι θέλεις να διαγράψεις την υπηρεσία "${slug}";`,
    );

    if (confirmed) {
      deleteServiceMutate(id);
    }
  };

  const services = data?.services ?? [];

  return (
    <div className="admin-home">
      <AdminHeader />

      <main className="search-service">
        <div className="search-service__container">
          <button
            type="button"
            onClick={() => navigate("/admin")}
            className="search-service__back"
          >
            <ArrowLeft size={20} />
            Πίσω στο Admin
          </button>

          <div className="search-service__header">
            <div className="search-service__heading">
              <h1>Εύρεση Υπηρεσίας</h1>
              <p>Αναζήτηση και διαχείριση υπηρεσιών.</p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/admin/addservice")}
              className="search-service__add-button"
            >
              <Plus size={18} />
              Νέα Υπηρεσία
            </button>
          </div>

          <div className="search-service__table-wrapper">
            <div className="search-service__table-header">
              <span>Υπηρεσίες</span>
              <span className="search-service__count">({services.length})</span>
            </div>

            {isLoading ? (
              <div className="search-service__loading">
                <Loader2 size={28} />
              </div>
            ) : isError ? (
              <p className="search-service__message search-service__message--error">
                Παρουσιάστηκε σφάλμα κατά τη φόρτωση των υπηρεσιών.
              </p>
            ) : services.length === 0 ? (
              <p className="search-service__message">Δεν βρέθηκαν υπηρεσίες.</p>
            ) : (
              <div className="search-service__table-scroll">
                <table className="search-service__table">
                  <thead>
                    <tr>
                      <th className="search-service__id-column">ID</th>
                      <th>Μικρή περιγραφή</th>
                      <th>Μεγάλη περιγραφή</th>
                      <th className="search-service__actions-column">
                        Ενέργειες
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {services.map((service: any) => (
                      <tr key={service.id}>
                        <td className="search-service__id">{service.id}</td>

                        <td>
                          <div className="search-service__slug">
                            <Music size={16} />
                            <span>{service.slug}</span>
                          </div>
                        </td>

                        <td className="search-service__description">
                          {service.short_description ?? "—"}
                        </td>

                        <td>
                          <div className="search-service__actions">
                            <button
                              type="button"
                              onClick={() =>
                                navigate(`/admin/editservice/${service.id}`)
                              }
                              title="Επεξεργασία"
                              className="search-service__edit"
                            >
                              <Pencil size={18} />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(service.id, service.slug)
                              }
                              title="Διαγραφή"
                              className="search-service__delete"
                              disabled={isDeleting}
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SearchService;
