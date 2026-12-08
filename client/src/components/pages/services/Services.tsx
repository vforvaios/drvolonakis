import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
// import "./Services.scss";
import { services } from "@/constants";

export default function Services() {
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
          <div className="services-page__grid">
            {services.map((service) => (
              <Link
                key={service.number}
                to={service.href}
                className="service-card"
              >
                <span className="service-card__number">
                  {service.number.padStart(2, "0")}
                </span>

                <div className="service-card__content">
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <span className="service-card__link">
                    Μάθετε περισσότερα
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
