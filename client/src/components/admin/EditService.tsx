import RichTextEditor from "react-rte";
import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";

import { getAdminServiceById, updateService } from "@/services/services";

import AdminHeader from "./AdminHeader";

export default function EditService() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [slug, setSlug] = useState("");

  const [valueShortDescription, setValueShortDescription] = useState(
    RichTextEditor.createEmptyValue(),
  );

  const [valueLargeDescription, setValueLargeDescription] = useState(
    RichTextEditor.createEmptyValue(),
  );

  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin-service", id],
    queryFn: () => getAdminServiceById(id!),
    enabled: !!id,
    refetchOnWindowFocus: false,
  });

  // Populate form when service data is loaded.
  useEffect(() => {
    if (!data?.service) return;

    const service = data.service;

    setSlug(service.slug ?? "");

    setValueShortDescription(
      RichTextEditor.createValueFromString(
        service.short_description ?? "",
        "html",
      ),
    );

    setValueLargeDescription(
      RichTextEditor.createValueFromString(
        service.large_description ?? "",
        "html",
      ),
    );
  }, [data]);

  const { mutate: updateServiceMutate, isPending } = useMutation({
    mutationFn: () =>
      updateService({
        id: id!,
        shortDescription: valueShortDescription.toString("html"),
        largeDescription: valueLargeDescription.toString("html"),
        slug,
      }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin_services"],
      });

      queryClient.invalidateQueries({
        queryKey: ["active-services"],
      });

      queryClient.invalidateQueries({
        queryKey: ["admin-service", id],
      });

      alert("Η υπηρεσία ενημερώθηκε επιτυχώς!");
      navigate("/admin/searchservice");
    },

    onError: (error) => {
      alert(error.message || "Παρουσιάστηκε σφάλμα κατά την ενημέρωση.");
    },
  });

  if (isLoading) {
    return (
      <div className="admin-home">
        <AdminHeader />
        <div className="search-service__loading">
          <Loader2 size={28} />
        </div>
      </div>
    );
  }

  if (isError || !data?.service) {
    return (
      <div className="admin-home">
        <AdminHeader />
        <section className="admin-home__content">
          <p>Δεν ήταν δυνατή η φόρτωση της υπηρεσίας.</p>
          <button onClick={() => navigate("/admin/searchservice")}>
            Επιστροφή
          </button>
        </section>
      </div>
    );
  }

  return (
    <div className="admin-home">
      <AdminHeader />

      <section className="admin-home__content">
        <button
          type="button"
          onClick={() => navigate("/admin/searchservice")}
          className="search-service__back"
        >
          <ArrowLeft size={20} />
          Πίσω στις Υπηρεσίες
        </button>

        <div className="admin_form">
          <h2>Επεξεργασία Υπηρεσίας #{id}</h2>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: "12px",
            }}
          >
            <label>Service Slug</label>

            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            />
          </div>

          <div className="RichTextEditor" style={{ minHeight: "400px" }}>
            <label>Service Short Description</label>

            <RichTextEditor
              value={valueShortDescription}
              onChange={setValueShortDescription}
            />
          </div>

          <div className="RichTextEditor" style={{ minHeight: "400px" }}>
            <label>Service Large Description</label>

            <RichTextEditor
              value={valueLargeDescription}
              onChange={setValueLargeDescription}
            />
          </div>
        </div>

        <button
          disabled={isPending || !slug.trim()}
          onClick={() => updateServiceMutate()}
          className="button--light"
        >
          {isPending ? "ΑΠΟΘΗΚΕΥΣΗ..." : "ΑΠΟΘΗΚΕΥΣΗ"}
        </button>
      </section>
    </div>
  );
}
