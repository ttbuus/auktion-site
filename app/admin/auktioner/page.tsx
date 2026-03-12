import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";

async function createAuction(formData: FormData) {
  "use server";

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/admin/auktioner");
  }

  const { data: adminUser } = await supabase
    .from("admin_users")
    .select("id, user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!adminUser) {
    redirect("/admin");
  }

  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const start_time = String(formData.get("start_time") || "").trim();
  const end_time = String(formData.get("end_time") || "").trim();
  const status = String(formData.get("status") || "draft").trim();

  if (!title || !description || !start_time || !end_time) {
    redirect("/admin/auktioner");
  }

  await supabase.from("auctions").insert({
    title,
    description,
    start_time,
    end_time,
    status,
  });

  redirect("/admin/auktioner");
}

export default async function AdminAuktionerPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/admin/auktioner");
  }

  const { data: adminUser } = await supabase
    .from("admin_users")
    .select("id, user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!adminUser) {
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
        <h1>Ingen adgang</h1>
        <p>Du har ikke adgang til denne side.</p>
        <Link href="/admin">Tilbage til admin</Link>
      </main>
    );
  }

  const { data: auctions, error } = await supabase
    .from("auctions")
    .select("*")
    .order("created_at", { ascending: false });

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
          <h1 style={{ margin: 0, fontSize: "32px" }}>Admin – Auktioner</h1>
          <p style={{ margin: "6px 0 0", color: "#d7deeb" }}>
            Opret og rediger auktioner
          </p>
        </div>

        <nav style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/admin" style={{ color: "white", textDecoration: "none" }}>
            Admin
          </Link>
          <Link href="/admin/auktioner" style={{ color: "white", textDecoration: "none" }}>
            Auktioner
          </Link>
          <Link href="/auktioner" style={{ color: "white", textDecoration: "none" }}>
            Se website
          </Link>
        </nav>
      </header>

      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "40px" }}>
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "18px",
            padding: "28px",
            border: "1px solid #e5e7eb",
            boxShadow: "0 16px 36px rgba(0,0,0,0.05)",
            marginBottom: "30px",
          }}
        >
          <h2 style={{ marginTop: 0, fontSize: "28px" }}>Ny auktion</h2>

          <form action={createAuction} style={{ display: "grid", gap: "16px" }}>
            <div style={{ display: "grid", gap: "8px" }}>
              <label>Titel</label>
              <input
                name="title"
                required
                placeholder="Fx: Diverse byggematerialer"
                style={{
                  padding: "14px",
                  borderRadius: "10px",
                  border: "1px solid #d1d5db",
                  fontSize: "16px",
                }}
              />
            </div>

            <div style={{ display: "grid", gap: "8px" }}>
              <label>Beskrivelse</label>
              <textarea
                name="description"
                required
                placeholder="Skriv en kort beskrivelse af auktionen"
                rows={4}
                style={{
                  padding: "14px",
                  borderRadius: "10px",
                  border: "1px solid #d1d5db",
                  fontSize: "16px",
                  resize: "vertical",
                }}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "16px",
              }}
            >
              <div style={{ display: "grid", gap: "8px" }}>
                <label>Starttid</label>
                <input
                  name="start_time"
                  type="datetime-local"
                  required
                  style={{
                    padding: "14px",
                    borderRadius: "10px",
                    border: "1px solid #d1d5db",
                    fontSize: "16px",
                  }}
                />
              </div>

              <div style={{ display: "grid", gap: "8px" }}>
                <label>Sluttid</label>
                <input
                  name="end_time"
                  type="datetime-local"
                  required
                  style={{
                    padding: "14px",
                    borderRadius: "10px",
                    border: "1px solid #d1d5db",
                    fontSize: "16px",
                  }}
                />
              </div>

              <div style={{ display: "grid", gap: "8px" }}>
                <label>Status</label>
                <select
                  name="status"
                  defaultValue="draft"
                  style={{
                    padding: "14px",
                    borderRadius: "10px",
                    border: "1px solid #d1d5db",
                    fontSize: "16px",
                  }}
                >
                  <option value="draft">draft</option>
                  <option value="upcoming">upcoming</option>
                  <option value="active">active</option>
                  <option value="ended">ended</option>
                </select>
              </div>
            </div>

            <div>
              <button
                type="submit"
                style={{
                  backgroundColor: "#1d4ed8",
                  color: "white",
                  border: "none",
                  padding: "14px 22px",
                  borderRadius: "12px",
                  fontWeight: 700,
                  fontSize: "16px",
                  cursor: "pointer",
                }}
              >
                Gem auktion
              </button>
            </div>
          </form>
        </div>

        <div
          style={{
            backgroundColor: "white",
            borderRadius: "18px",
            padding: "28px",
            border: "1px solid #e5e7eb",
            boxShadow: "0 16px 36px rgba(0,0,0,0.05)",
          }}
        >
          <h2 style={{ marginTop: 0, fontSize: "28px" }}>Eksisterende auktioner</h2>

          {error ? (
            <p style={{ color: "red" }}>{error.message}</p>
          ) : !auctions || auctions.length === 0 ? (
            <p>Der er endnu ingen auktioner.</p>
          ) : (
            <div style={{ display: "grid", gap: "14px" }}>
              {auctions.map((auction) => (
                <div
                  key={auction.id}
                  style={{
                    padding: "18px",
                    border: "1px solid #e5e7eb",
                    borderRadius: "12px",
                    backgroundColor: "#f9fafb",
                  }}
                >
                  <h3 style={{ margin: "0 0 8px" }}>{auction.title}</h3>
                  <p style={{ margin: "0 0 6px", color: "#4b5563" }}>
                    {auction.description}
                  </p>
                  <p style={{ margin: "0 0 6px" }}>
                    <strong>Status:</strong> {auction.status}
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Slutter:</strong>{" "}
                    {auction.end_time
                      ? new Date(auction.end_time).toLocaleString()
                      : "-"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
