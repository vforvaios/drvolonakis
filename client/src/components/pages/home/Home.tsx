import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { getHomeServices } from "@/services/services";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

export default function Home() {
  const { data: servicesData, isFetching: servicesIsFetching } = useQuery({
    queryKey: ["active-services"],
    queryFn: () => getHomeServices(),
    refetchOnWindowFocus: false,
  });
  return (
    <>
      <Helmet>
        <title>Δρ. Βολωνάκης | Ορθοπεδικός Χειρουργός</title>
        <meta
          name="description"
          content="Ανακαλύψτε σύγχρονες ορθοπεδικές προσεγγίσεις, ενημερωθείτε για τις παθήσεις και βρείτε τη θεραπευτική φροντίδα που ανταποκρίνεται στις ανάγκες σας."
        />
        <meta
          property="og:title"
          content="Δρ. Βολωνάκης | Ορθοπεδικός Χειρουργός"
        />
        <meta
          property="og:description"
          content="Βρείτε τη φροντίδα που χρειάζεστε, με επίκεντρο τη δική σας υγεία και ποιότητα ζωής."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="home">
        {/* Hero */}
        <section className="hero section container page-enter">
          <div className="hero__decoration" />

          <div className="hero__inner">
            <div className="hero__content">
              <div className="eyebrow">
                <span />Η ΔΙΚΗ ΣΑΣ ΟΡΘΟΠΕΔΙΚΗ ΦΡΟΝΤΙΔΑ
              </div>

              <h1>
                Η κίνηση είναι
                <span>ζωή.</span>
              </h1>

              <p className="hero__description">
                Βρείτε σύγχρονες ορθοπεδικές λύσεις προσαρμοσμένες στις δικές
                σας ανάγκες. Ενημερωθείτε για τις παθήσεις, τις διαθέσιμες
                θεραπείες και τις δυνατότητες αποκατάστασης που μπορούν να
                βελτιώσουν την καθημερινότητά σας.
              </p>

              <div className="actions">
                <Link
                  to="/services"
                  className="button button--primary button--large"
                >
                  Ανακαλύψτε τις παθήσεις
                  <span aria-hidden="true">→</span>
                </Link>

                <Link to="/biography" className="button-text">
                  Γνωρίστε τον γιατρό σας
                </Link>
              </div>
            </div>

            {/* Abstract visual */}
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-visual__circle hero-visual__circle--outer" />
              <div className="hero-visual__circle hero-visual__circle--middle" />
              <div className="hero-visual__circle hero-visual__circle--inner" />

              <div className="hero-visual__center">
                <svg viewBox="0 0 100 100" fill="none">
                  <path
                    d="M50 12 C39 20 61 27 48 35 C35 43 62 50 48 59 C36 68 60 76 50 88"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M38 19 C62 16 64 29 39 33 M38 42 C62 39 64 52 39 56 M38 65 C62 62 64 75 39 79"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="hero-visual__info hero-visual__info--top">
                <strong>Η δική σας φροντίδα</strong>
                <span>με βάση τις ανάγκες σας</span>
              </div>

              <div className="hero-visual__info hero-visual__info--bottom">
                <strong>Σύγχρονη γνώση</strong>
                <span>για τη δική σας υγεία</span>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="section container meet-the-doctor">
          <div className="eyebrow">
            <span />
            ΚΑΛΩΣ ΗΡΘΑΤΕ
          </div>
          <div className="flex">
            <div className="flex50">
              <h2>
                Βάλτε την υγεία του μυοσκελετικού σας συστήματος σε
                προτεραιότητα.
              </h2>
            </div>

            <div className="flex-50">
              <p>
                Οι δικές σας ανάγκες είναι μοναδικές. Ενημερωθείτε σωστά,
                κατανοήστε την κατάστασή σας και ανακαλύψτε τις θεραπευτικές
                επιλογές που ανταποκρίνονται στη δική σας καθημερινότητα, με
                στόχο την καλύτερη δυνατή αποκατάσταση.
              </p>

              <Link to="/biography" className="text-link">
                Γνωρίστε τον γιατρό σας →
              </Link>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="section container">
          <div className="eyebrow">
            <span />
            ΙΑΤΡΙΚΕΣ ΥΠΗΡΕΣΙΕΣ
          </div>

          <div>
            <div className="services__header">
              <Link to="/services" className="text-link">
                Ανακαλύψτε όλες τις υπηρεσίες →
              </Link>
            </div>

            {servicesIsFetching ? (
              <div style={{ textAlign: "center", width: "100%" }}>
                <Loader2 className="spinner" />
              </div>
            ) : (
              <div className="services__grid">
                {servicesData?.services?.map((service: any) => (
                  <Link
                    key={service.slug}
                    to={`services/${service.slug}`}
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
          </div>
        </section>
      </div>
    </>
  );
}
