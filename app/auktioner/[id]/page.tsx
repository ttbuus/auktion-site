import Link from "next/link";
import { createClient } from "../../../lib/supabase/server";
import BidBox from "../../../components/BidBox";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AuktionPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: auction, error: auctionError } = await supabase
    .from("auctions")
    .select("*")
    .eq("id", id)
    .single();

  const { data: items, error: itemsError } = await supabase
    .from("items")
    .select("*")
    .eq("auction_id", id)
    .order("id", { ascending: true });

  if (auctionError) {
    return (
      <main style={{ padding: "40px", fontFamily: "Arial" }}>
        <h1>Auktion ikke fundet</h1>
        <p>{auctionError.message}</p>
        <Link href="/auktioner">Tilbage til auktioner</Link>
      </main>
    );
  }

  if (itemsError) {
    return (
      <main style={{ padding: "40px", fontFamily: "Arial" }}>
        <h1>Fejl ved hentning af varer</h1>
        <p>{itemsError.message}</p>
        <Link href="/auktioner">Tilbage til auktioner</Link>
      </main>
    );
  }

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
            Auktionsdetaljer
          </p>
        </div>

        <nav style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/" style={{ color: "white", textDecoration: "none" }}>
            Til MT Nuuk ApS
          </Link>
          <Link
            href="/auktioner"
            style={{ color: "white", textDecoration: "none" }}
          >
            Auktioner
          </Link>
          <Link href="/login" style={{ color: "white", textDecoration: "none" }}>
            Login
          </Link>
        </nav>
      </header>

      <section
        style={{
          padding: "60px 40px",
          background: "linear-gradient(to right, #e5e7eb, #f9fafb)",
        }}
      >
        <div style={{ maxWidth: "950px" }}>
          <Link
            href="/auktioner"
            style={{
              display: "inline-block",
              marginBottom: "20px",
              color: "#111827",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            ← Tilbage til auktioner
          </Link>

          <h2 style={{ fontSize: "42px", marginBottom: "20px" }}>
            {auction.title}
          </h2>

          <p style={{ fontSize: "18px", lineHeight: 1.6, maxWidth: "850px" }}>
            {auction.description}
          </p>

          <p style={{ marginTop: "20px", fontWeight: 600 }}>
            Status: {auction.status}
          </p>

          <p style={{ color: "#b91c1c", fontWeight: 600 }}>
            Slutter: {new Date(auction.end_time).toLocaleString()}
          </p>
        </div>
      </section>

      <section style={{ padding: "50px 40px" }}>
        <h3 style={{ fontSize: "30px", marginBottom: "24px" }}>
          Varer i auktionen
        </h3>

        {!items || items.length === 0 ? (
          <p>Der er endnu ikke oprettet varer til denne auktion.</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {items.map((item) => (
              <div
                key={item.id}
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
                  Varebillede kommer her
                </div>

                <div style={{ padding: "24px" }}>
                  <h4 style={{ margin: "0 0 12px", fontSize: "22px" }}>
                    {item.title}
                  </h4>

                  <p style={{ margin: "0 0 12px", lineHeight: 1.6 }}>
                    {item.description}
                  </p>

                  <p style={{ margin: "8px 0" }}>
                    <strong>Startpris:</strong> {item.start_price}
                  </p>

                  <p style={{ margin: "8px 0" }}>
                    <strong>Nuværende pris:</strong> {item.current_price}
                  </p>

                  <p style={{ margin: "8px 0 20px" }}>
                    <strong>Budstigning:</strong> {item.bid_increment}
                  </p>

                  {user ? (
                    <BidBox
                      itemId={item.id}
                      currentPrice={Number(item.current_price)}
                      bidIncrement={Number(item.bid_increment)}
                    />
                  ) : (
                    <Link
                      href="/login"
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
                      Log ind for at byde
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}