import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage, getStatus } from "../api/client";
import ErrorMessage from "../components/common/ErrorMessage";

interface LoginErrors {
  email?: string;
  password?: string;
}

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<LoginErrors>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // 1) Vizedeki alan kontrolleri
    const found: LoginErrors = {};
    if (!email.includes("@")) found.email = "Geçerli bir e-posta girin.";
    if (password.length < 6) found.password = "Şifre en az 6 karakter olmalı.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // 2) API'ye gönder; istek sürerken düğme kilitli
    setSubmitting(true);
    setServerError("");
    try {
      await login(email.trim(), password);
      navigate("/admin");
    } catch (err) {
      setServerError(
        getStatus(err) === 401
          ? "E-posta ya da şifre hatalı."
          : getErrorMessage(err),
      );
      setSubmitting(false);
    }
  }

  return (
    <>
      <h2>Giriş Yap</h2>

      {serverError && <ErrorMessage message={serverError} />}

      <form noValidate onSubmit={handleSubmit}>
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
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={errors.password ? true : undefined}
          />
          <span className="hata">{errors.password}</span>
        </p>

        <button type="submit" disabled={submitting}>
          {submitting ? "Giriş yapılıyor…" : "Giriş yap"}
        </button>
      </form>

      <p>
        <Link to="/forgot-password">Şifremi unuttum</Link> ·{" "}
        <Link to="/register">Hesabın yok mu? Kayıt ol</Link>
      </p>
    </>
  );
}

export default LoginPage;