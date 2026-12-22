import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Activity, Crosshair, Clock3, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getServiceDetailsBySlug } from "@/services/services";

const ServiceDetails = () => {
  const { slug } = useParams();

  const { data: serviceDetailsData, isFetching } = useQuery({
    queryKey: ["service-details", slug],
    queryFn: () => getServiceDetailsBySlug(slug as any),
    refetchOnWindowFocus: false,
  });

  if (!serviceDetailsData && !isFetching) {
    return (
      <div className="service-details service-details--not-found">
        <div className="container">
          <h1>Η υπηρεσία δεν βρέθηκε</h1>
          <Link to="/services" className="service-details__back">
            <ArrowLeft size={18} />
            Όλες οι υπηρεσίες
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* <Helmet>
        <title>{service.title} | Δρ. Εμμανουήλ Ι. Βολωνάκης</title>
        <meta name="description" content={service.description} />
      </Helmet> */}

      <div className="page-enter">
        <section className="hero container section">
          <div>
            <div>
              <div className="eyebrow">
                <span />
                ΟΡΘΟΠΕΔΙΚΗ ΦΡΟΝΤΙΔΑ
              </div>

              {/* <h1>
                {service.title}
                <span>{service.subtitle}</span>
                </h1> */}

              <div className="service-details__divider" />
              {isFetching ? (
                <div style={{ textAlign: "center", width: "100%" }}>
                  <Loader2 className="spinner" />
                </div>
              ) : (
                <p className="service-details__intro">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: serviceDetailsData.service[0].short_description,
                    }}
                  />
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="section container">
          <div
            className="flex service-with-image"
            style={{ alignItems: "start", gap: "12px" }}
          >
            <img
              width="100%"
              src="https://sa1s3optim.patientpop.com/assets/images/provider/photos/2808911.jpeg"
              style={{ maxWidth: "40%" }}
            />
            <div className="flex details-grid" style={{ flexGrow: 1 }}>
              <article>
                {isFetching ? (
                  <div style={{ textAlign: "center", width: "100%" }}>
                    <Loader2 className="spinner" />
                  </div>
                ) : (
                  <div
                    dangerouslySetInnerHTML={{
                      __html: serviceDetailsData.service[0].large_description,
                    }}
                  />
                )}
              </article>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ServiceDetails;
