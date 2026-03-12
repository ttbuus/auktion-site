"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "../../lib/supabase/client";

export default function LoginPage() {
  const supabase = createClient();
  const searchParams = useSearchParams();

  const next = searchParams.get("next") || "/auktioner";

  const [isRegister, setIsRegister] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [cvr, setCvr] = useState("");
  const [phone, setPhone] = useState("");
  const [billingEmail, setBillingEmail] = useState("");

  const [terms, setTerms] = useState(false);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function register() {
    if (!terms) {
      setMessage("Du skal acceptere vilkår og betingelser.");
      return;
    }

    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    const user = data.user;

    if (user) {
      const { error: profileError } = await supabase.from("profiles").insert({
        user_id: user.id,
        full_name: fullName,
        company_name: companyName,
        cvr_number: cvr,
        phone: phone,
        email: email,
        billing_email: billingEmail,
        terms_accepted: true,
        terms_accepted_at: new Date().toISOString(),
      });

      if (profileError) {
        setMessage(profileError.message);
      } else {
        setMessage("Bruger oprettet. Du kan nu logge ind.");
        setIsRegister(false);
      }
    }

    setLoading(false);
  }

  async function login() {
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
    } else {
      window.location.href = next;
    }

    setLoading(false);
  }

  return (
    <main style={{ maxWidth: "500px", margin: "60px auto", fontFamily: "Arial" }}>
      <h1>{isRegister ? "Opret bruger" : "Login"}</h1>

      {isRegister && (
        <>
          <input
            placeholder="Fulde navn"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <input
            placeholder="Firmanavn"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <input
            placeholder="CVR nummer"
            value={cvr}
            onChange={(e) => setCvr(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <input
            placeholder="Telefon"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <input
            placeholder="Faktura email"
            value={billingEmail}
            onChange={(e) => setBillingEmail(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />
        </>
      )}

      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <input
        type="password"
        placeholder="Adgangskode"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      {isRegister && (
        <div style={{ marginBottom: "15px" }}>
          <div
            style={{
              height: "120px",
              overflowY: "scroll",
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              fontSize: "13px",
            }}
          >
            Her indsættes jeres vilkår og betingelser.
            Brugeren skal kunne scrolle og læse dem før accept.
          </div>

          <label>
            <input
              type="checkbox"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
            />{" "}
            Jeg accepterer vilkår og betingelser
          </label>
        </div>
      )}

      {isRegister ? (
        <button onClick={register} disabled={loading}>
          Opret bruger
        </button>
      ) : (
        <button onClick={login} disabled={loading}>
          Log ind
        </button>
      )}

      <div style={{ marginTop: "20px" }}>
        {isRegister ? (
          <button onClick={() => setIsRegister(false)}>
            Har du allerede en bruger? Log ind
          </button>
        ) : (
          <button onClick={() => setIsRegister(true)}>
            Opret ny bruger
          </button>
        )}
      </div>

      {message && <p style={{ marginTop: "20px", color: "red" }}>{message}</p>}
    </main>
  );
}