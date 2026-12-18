import { getServices } from "@/services/services";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function Services() {
  const { data: servicesData, isFetching: servicesIsFetching } = useQuery({
    queryKey: ["active-services"],
    queryFn: () => getServices(),
    refetchOnWindowFocus: false,
  });
  return (
    <main className="services-page">
      <Helmet>
        <title>Ιατρικές Υπηρεσίες | Δρ. Εμμανουήλ Ι. Βολωνάκης</title>
        <meta
          name="description"
          content="Ανακαλύψτε τις ορθοπεδικές υπηρεσίες και τις σύγχρονες θεραπευτικές προσεγγίσεις του Δρ. Εμμανουήλ Ι. Βολωνάκη."
        />
      </Helmet>

      <div className="page-enter">
        <section className="hero section container">
          <div className="eyebrow">
            <span />
            ΟΡΘΟΠΕΔΙΚΗ ΦΡΟΝΤΙΔΑ
          </div>

          <h1>
            Ιατρικές
            <span>Υπηρεσίες</span>
          </h1>

          <p>
            Σύγχρονες διαγνωστικές και θεραπευτικές προσεγγίσεις με στόχο την
            αντιμετώπιση του πόνου, την αποκατάσταση της κινητικότητας και τη
            βελτίωση της ποιότητας ζωής.
          </p>
        </section>

        <section className="section container">
          {servicesIsFetching ? (
            <div style={{ textAlign: "center", width: "100%" }}>
              <Loader2 className="spinner" />
            </div>
          ) : (
            <div className="services-page__grid">
              {servicesData?.services?.map((service: any) => (
                <Link
                  key={service.slug}
                  to={service.slug}
                  className="service-card"
                >
                  <div className="service-card__content">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: service.short_description,
                      }}
                    />

                    <span className="service-card__link">
                      Μάθετε περισσότερα
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
