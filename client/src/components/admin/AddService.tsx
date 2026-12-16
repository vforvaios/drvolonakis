import RichTextEditor from "react-rte";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { addService } from "@/services/services";
import AdminHeader from "./AdminHeader";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AddService({ onChange }: any) {
  const navigate = useNavigate();

  const [slug, setSlug] = useState<string>("");
  // RICH TEXT EDITOR
  const [valueShortDescription, setValueShortDescription] = useState(
    RichTextEditor.createEmptyValue(),
  );

  const [valueLargeDescription, setValueLargeDescription] = useState(
    RichTextEditor.createEmptyValue(),
  );

  const handleOnChangeShortDescription = (value: any) => {
    setValueShortDescription(value);
    if (onChange) {
      onChange(value.toString("html"));
    }
  };

  const handleOnChangeLargeDescription = (value: any) => {
    setValueLargeDescription(value);
    if (onChange) {
      onChange(value.toString("html"));
    }
  };

  const { mutate: addServiceMutate, isPending } = useMutation({
    mutationFn: () =>
      addService({
        shortDescription: valueShortDescription.toString("html"),
        largeDescription: valueLargeDescription.toString("html"),
        slug,
      }),
    onSuccess: () => {
      alert("Η υπηρεσία προστέθηκε επιτυχώς!");
    },
    onError: (error) => {
      alert(error.message || "Παρουσιάστηκε σφάλμα κατά την αποθήκευση.");
    },
  });

  return (
    <div className="admin-home">
      <AdminHeader />

      <section className="admin-home__content">
        <button
          type="button"
          onClick={() => navigate("/admin")}
          className="search-service__back"
        >
          <ArrowLeft size={20} />
          Πίσω στο Admin
        </button>
        <div className="admin_form">
          <div style={{ display: "flex", flexDirection: "row", gap: "12px" }}>
            <label>Service Slug</label>
            <input
              type="text"
              value={slug}
              onChange={(e: any) => setSlug(e.target.value)}
            />
          </div>
          <div className="RichTextEditor" style={{ minHeight: "400px" }}>
            <label>Service Short Description</label>
            <RichTextEditor
              value={valueShortDescription}
              onChange={handleOnChangeShortDescription}
            />
          </div>
          <div className="RichTextEditor" style={{ minHeight: "400px" }}>
            <label>Service Large Description</label>
            <RichTextEditor
              value={valueLargeDescription}
              onChange={handleOnChangeLargeDescription}
            />
          </div>
        </div>
        <div>
          <button
            disabled={isPending}
            onClick={() => addServiceMutate()}
            className="button--light"
          >
            ΑΠΟΘΗΚΕΥΣΗ
          </button>
        </div>
      </section>
    </div>
  );
}
