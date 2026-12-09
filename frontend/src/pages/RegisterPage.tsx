import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { register } from "../api/auth-service";
import { getErrorMessage, getStatus } from "../api/client";
import ErrorMessage from "../components/common/ErrorMessage";

interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  password2?: string;
}

function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // 1) Alan kontrolleri
    const found: RegisterErrors = {};
    if (name.trim().length < 3) found.name = "Ad soyad en az 3 karakter olmalı.";
    if (!email.includes("@")) found.email = "Geçerli bir e-posta girin.";
    if (password.length < 6) found.password = "Şifre en az 6 karakter olmalı.";
    if (password2 !== password) found.password2 = "Şifreler aynı değil.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // 2) Kayıt ol, ardından aynı bilgilerle giriş yap
    setSubmitting(true);
    setServerError("");
    try {
      await register(name.trim(), email.trim(), password);
      await login(email.trim(), password);
      navigate("/admin");
    } catch (err) {
      setServerError(
        getStatus(err) === 409
          ? "Bu e-posta zaten kayıtlı."
          : getErrorMessage(err),
      );
      setSubmitting(false);
    }
  }

  return (
    <>
      <h2>Kayıt Ol</h2>

      {serverError && <ErrorMessage message={serverError} />}

      <form noValidate onSubmit={handleSubmit}>
        <p>
          <label htmlFor="name">Ad Soyad</label>
          <input
            type="text"
            id="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={errors.name ? true : undefined}
          />
          <span className="hata">{errors.name}</span>
        </p>

        <p>
          <label htmlFor="email">E-posta</label>
          <input
            type="email"
            id="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors.email ? true : undefined}
          />
          <span className="hata">{errors.email}</span>
        </p>

        <p>
          <label htmlFor="password">Şifre</label>
          <input
            type="password"
            id="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={errors.password ? true : undefined}
          />
          <span className="hata">{errors.password}</span>
        </p>

        <p>
          <label htmlFor="password2">Şifre (tekrar)</label>
          <input
            type="password"
            id="password2"
            autoComplete="new-password"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            aria-invalid={errors.password2 ? true : undefined}
          />
          <span className="hata">{errors.password2}</span>
        </p>

        <button type="submit" disabled={submitting}>
          {submitting ? "Kaydediliyor…" : "Kayıt ol"}
        </button>
      </form>

      <p>
        <Link to="/login">Zaten hesabın var mı? Giriş yap</Link>
      </p>
    </>
  );
}

export default RegisterPage;