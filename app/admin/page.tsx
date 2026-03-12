import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
   redirect("/login?next=/admin");
  }

  const { data: adminUser, error } = await supabase
    .from("admin_users")
    .select("id, user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !adminUser) {
    return (
      <main
        style={{
          minHeight: "100vh",
          padding: "60px 40px",
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#f3f5f8",
          color: "#1f2937",
        }}
      >
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            backgroundColor: "white",
            borderRadius: "20px",
            padding: "40px",
            border: "1px solid #e5e7eb",
            boxShadow: "0 18px 40px rgba(0,0,0,0.06)",
          }}
        >
          <h1 style={{ marginTop: 0, fontSize: "42px" }}>Admin</h1>
          <p style={{ fontSize: "20px", lineHeight: 1.7 }}>
            Du har ikke adgang til administrationsmodulet.
          </p>

          <div style={{ display: "flex", gap: "14px", marginTop: "24px", flexWrap: "wrap" }}>
            <Link
              href="/"
              style={{
                backgroundColor: "#111827",
                color: "white",
                textDecoration: "none",
                padding: "14px 22px",
                borderRadius: "12px",
                fontWeight: 700,
              }}
            >
              Til forsiden
            </Link>

            <Link
              href="/auktioner"
              style={{
                backgroundColor: "#eef2f7",
                color: "#111827",
                textDecoration: "none",
                padding: "14px 22px",
                borderRadius: "12px",
                fontWeight: 700,
              }}
            >
              Til auktioner
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f3f5f8",
        color: "#1f2937",
      }}
    >
      <header
        style={{
          background: "linear-gradient(90deg, #061326 0%, #0b1f45 100%)",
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
          <h1 style={{ margin: 0, fontSize: "32px" }}>Admin</h1>
          <p style={{ margin: "6px 0 0", color: "#d7deeb" }}>
            Administrationsmodul for MT Nuuk ApS
          </p>
        </div>

        <nav style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/" style={{ color: "white", textDecoration: "none" }}>
            Forside
          </Link>
          <Link href="/auktioner" style={{ color: "white", textDecoration: "none" }}>
            Auktioner
          </Link>
          <Link href="/admin" style={{ color: "white", textDecoration: "none" }}>
            Admin
          </Link>
        </nav>
      </header>

      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "40px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          <Link
            href="/admin/auktioner"
            style={{
              backgroundColor: "white",
              borderRadius: "18px",
              padding: "28px",
              textDecoration: "none",
              color: "#1f2937",
              border: "1px solid #e5e7eb",
              boxShadow: "0 16px 36px rgba(0,0,0,0.05)",
            }}
          >
            <h2 style={{ marginTop: 0, fontSize: "30px" }}>Auktioner</h2>
            <p style={{ margin: 0, lineHeight: 1.7, color: "#4b5563" }}>
              Opret og rediger auktioner samt opret og rediger varer.
            </p>
          </Link>

          <Link
            href="/admin/aktuelle-auktioner"
            style={{
              backgroundColor: "white",
              borderRadius: "18px",
              padding: "28px",
              textDecoration: "none",
              color: "#1f2937",
              border: "1px solid #e5e7eb",
              boxShadow: "0 16px 36px rgba(0,0,0,0.05)",
            }}
          >
            <h2 style={{ marginTop: 0, fontSize: "30px" }}>Aktuelle auktioner</h2>
            <p style={{ margin: 0, lineHeight: 1.7, color: "#4b5563" }}>
              Se aktive auktioner og aktuelle bud.
            </p>
          </Link>

          <Link
            href="/admin/afsluttede-auktioner"
            style={{
              backgroundColor: "white",
              borderRadius: "18px",
              padding: "28px",
              textDecoration: "none",
              color: "#1f2937",
              border: "1px solid #e5e7eb",
              boxShadow: "0 16px 36px rgba(0,0,0,0.05)",
            }}
          >
            <h2 style={{ marginTop: 0, fontSize: "30px" }}>Afsluttede auktioner</h2>
            <p style={{ margin: 0, lineHeight: 1.7, color: "#4b5563" }}>
              Se vindere og afsluttede resultater.
            </p>
          </Link>

          <Link
            href="/admin/hjemmeside"
            style={{
              backgroundColor: "white",
              borderRadius: "18px",
              padding: "28px",
              textDecoration: "none",
              color: "#1f2937",
              border: "1px solid #e5e7eb",
              boxShadow: "0 16px 36px rgba(0,0,0,0.05)",
            }}
          >
            <h2 style={{ marginTop: 0, fontSize: "30px" }}>Hjemmeside</h2>
            <p style={{ margin: 0, lineHeight: 1.7, color: "#4b5563" }}>
              Her skal hele forsiden og sidens indhold senere kunne redigeres.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}