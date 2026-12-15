import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft, ShieldCheck } from "lucide-react";

import { loginUser } from "@/services/login";
import { useAuth } from "@/context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      login(data.token, data.userLoggedIn);
      navigate("/admin");
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    mutation.mutate({
      email,
      password,
    });
  };

  return (
    <div className="admin-login">
      <section className="admin-login__brand">
        <div className="admin-login__brand-content">
          <Link to="/" className="admin-login__brand-logo">
            <span className="admin-login__brand-monogram">Β</span>
            <span>
              <strong>Δρ. Βολωνάκης</strong>
              <small>Ορθοπεδικός Χειρουργός</small>
            </span>
          </Link>

          <div className="admin-login__brand-message">
            <span className="admin-login__eyebrow">ADMINISTRATION PORTAL</span>

            <h1>
              Η φροντίδα
              <br />
              ξεκινά από
              <br />
              <span>τη λεπτομέρεια.</span>
            </h1>

            <p>
              Διαχειριστείτε το περιεχόμενο και τις πληροφορίες του ιατρείου σας
              μέσα από ένα ασφαλές περιβάλλον.
            </p>
          </div>

          <div className="admin-login__brand-footer">
            <ShieldCheck size={18} />
            <span>Ασφαλής πρόσβαση διαχείρισης</span>
          </div>
        </div>

        <div className="admin-login__decoration" aria-hidden="true">
          <div className="admin-login__decoration-circle" />
          <div className="admin-login__decoration-line" />
        </div>
      </section>

      <section className="admin-login__form-section">
        <div className="admin-login__form-wrapper">
          <Link to="/" className="admin-login__back">
            <ArrowLeft size={16} />
            Επιστροφή στην ιστοσελίδα
          </Link>

          <div className="admin-login__form-heading">
            <span className="admin-login__eyebrow">ΚΑΛΩΣ ΗΡΘΑΤΕ</span>

            <h2>Σύνδεση διαχειριστή</h2>

            <p>
              Συνδεθείτε στον λογαριασμό σας για να αποκτήσετε πρόσβαση στο
              περιβάλλον διαχείρισης.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="admin-login__form">
            <div className="admin-login__field">
              <label htmlFor="email">Διεύθυνση email</label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                autoComplete="username"
                required
              />
            </div>

            <div className="admin-login__field">
              <label htmlFor="password">Κωδικός πρόσβασης</label>

              <div className="admin-login__password-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Εισάγετε τον κωδικό σας"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="admin-login__password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? "Απόκρυψη κωδικού" : "Εμφάνιση κωδικού"
                  }
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {mutation.isError && (
              <div className="admin-login__error" role="alert">
                Δεν ήταν δυνατή η σύνδεση. Ελέγξτε το email και τον κωδικό
                πρόσβασής σας και δοκιμάστε ξανά.
              </div>
            )}

            <button
              type="submit"
              className="admin-login__submit"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Γίνεται σύνδεση..." : "Σύνδεση"}
            </button>
          </form>

          <p className="admin-login__security-note">
            <ShieldCheck size={15} />Η πρόσβαση επιτρέπεται μόνο σε
            εξουσιοδοτημένους χρήστες.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Login;
