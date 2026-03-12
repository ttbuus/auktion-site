import Link from "next/link";
import { createClient } from "../../lib/supabase/server";

export default async function AuktionerPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: auctions, error } = await supabase
    .from("auctions")
    .select("*")
    .order("end_time", { ascending: true });

  if (error) {
    return (
      <main style={{ padding: "40px", fontFamily: "Arial" }}>
        <h1>MT Nuuk - Auktion</h1>
        <p>Der opstod en fejl ved hentning af auktioner.</p>
        <p>{error.message}</p>
      </main>
    );
  }

  const activeAuctions =
    auctions?.filter((auction) => auction.status === "active") || [];

  const endedAuctions =
    auctions?.filter((auction) => auction.status === "ended") || [];

  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f7f7f7",
        minHeight: "100vh",
        color: "#1f2937",
      }}
    >
      <header
        style={{
          backgroundColor: "#111827",
          color: "white",
          padding: "20px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: "28px" }}>MT Nuuk - Auktion</h1>
          <p style={{ margin: "6px 0 0", color: "#d1d5db" }}>
            Aktive og afsluttede auktioner
          </p>
        </div>

        <nav style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/" style={{ color: "white", textDecoration: "none" }}>
            Til MT Nuuk ApS
          </Link>
          <Link href="/auktioner" style={{ color: "white", textDecoration: "none" }}>
            Auktioner
          </Link>
          {user ? (
            <Link href="/min-profil" style={{ color: "white", textDecoration: "none" }}>
              Min profil
            </Link>
          ) : (
            <Link href="/login" style={{ color: "white", textDecoration: "none" }}>
              Login
            </Link>
          )}
        </nav>
      </header>

      <section
        style={{
          padding: "60px 40px",
          background: "linear-gradient(to right, #e5e7eb, #f9fafb)",
        }}
      >
        <div style={{ maxWidth: "950px" }}>
          <h2 style={{ fontSize: "42px", marginBottom: "20px" }}>
            Auktioner
          </h2>
          <p style={{ fontSize: "18px", lineHeight: 1.6 }}>
            Her finder du både aktive og afsluttede auktioner. Login er kun
            nødvendigt, hvis du ønsker at afgive bud.
          </p>
        </div>
      </section>

      <section style={{ padding: "50px 40px" }}>
        <h3 style={{ fontSize: "30px", marginBottom: "24px" }}>
          Aktive auktioner
        </h3>

        {activeAuctions.length === 0 ? (
          <p>Ingen aktive auktioner endnu.</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {activeAuctions.map((auction) => (
              <div
                key={auction.id}
                style={{
                  backgroundColor: "white",
                  borderRadius: "14px",
                  overflow: "hidden",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                  border: "1px solid #e5e7eb",
                }}
              >
                <div
                  style={{
                    height: "220px",
                    backgroundColor: "#cbd5e1",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#374151",
                    textAlign: "center",
                    padding: "20px",
                    fontSize: "16px",
                    fontWeight: 600,
                  }}
                >
                  Auktionsbillede kommer her
                </div>

                <div style={{ padding: "24px" }}>
                  <h4 style={{ margin: "0 0 12px", fontSize: "24px" }}>
                    {auction.title}
                  </h4>

                  <p style={{ margin: "0 0 12px", lineHeight: 1.6 }}>
                    {auction.description}
                  </p>

                  <p style={{ margin: "8px 0", color: "#047857", fontWeight: 600 }}>
                    Aktiv
                  </p>

                  <p style={{ margin: "8px 0 20px", color: "#b91c1c", fontWeight: 600 }}>
                    Slutter: {new Date(auction.end_time).toLocaleString()}
                  </p>

                  <Link
                    href={`/auktioner/${auction.id}`}
                    style={{
                      display: "block",
                      backgroundColor: "#111827",
                      color: "white",
                      textDecoration: "none",
                      padding: "12px 18px",
                      borderRadius: "8px",
                      textAlign: "center",
                      fontSize: "15px",
                    }}
                  >
                    Se auktion
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section style={{ padding: "20px 40px 60px" }}>
        <h3 style={{ fontSize: "30px", marginBottom: "24px" }}>
          Afsluttede auktioner
        </h3>

        {endedAuctions.length === 0 ? (
          <p>Ingen afsluttede auktioner endnu.</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {endedAuctions.map((auction) => (
              <div
                key={auction.id}
                style={{
                  backgroundColor: "white",
                  borderRadius: "14px",
                  overflow: "hidden",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                  border: "1px solid #e5e7eb",
                  opacity: 0.75,
                }}
              >
                <div
                  style={{
                    height: "220px",
                    backgroundColor: "#d1d5db",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#374151",
                    textAlign: "center",
                    padding: "20px",
                    fontSize: "16px",
                    fontWeight: 600,
                  }}
                >
                  Auktionsbillede kommer her

                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "rgba(55, 65, 81, 0.55)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontSize: "28px",
                      fontWeight: 700,
                      letterSpacing: "1px",
                    }}
                  >
                    AFSLUTTET
                  </div>
                </div>

                <div style={{ padding: "24px" }}>
                  <h4 style={{ margin: "0 0 12px", fontSize: "24px" }}>
                    {auction.title}
                  </h4>

                  <p style={{ margin: "0 0 12px", lineHeight: 1.6 }}>
                    {auction.description}
                  </p>

                  <p style={{ margin: "8px 0", color: "#6b7280", fontWeight: 600 }}>
                    Afsluttet
                  </p>

                  <p style={{ margin: "8px 0 20px", color: "#6b7280", fontWeight: 600 }}>
                    Sluttede: {new Date(auction.end_time).toLocaleString()}
                  </p>

                  <Link
                    href={`/auktioner/${auction.id}`}
                    style={{
                      display: "block",
                      backgroundColor: "#6b7280",
                      color: "white",
                      textDecoration: "none",
                      padding: "12px 18px",
                      borderRadius: "8px",
                      textAlign: "center",
                      fontSize: "15px",
                    }}
                  >
                    Se auktion
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}