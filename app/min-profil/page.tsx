import Link from "next/link";
import { createClient } from "../../lib/supabase/server";

export default async function MinProfilPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <main style={{ padding: "40px", fontFamily: "Arial" }}>
        <h1>Min profil</h1>
        <p>Du skal være logget ind for at se denne side.</p>
        <Link href="/login">Gå til login</Link>
      </main>
    );
  }

  const { data: myBids, error: bidsError } = await supabase
    .from("bids")
    .select("id, item_id, amount, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (bidsError) {
    return (
      <main style={{ padding: "40px", fontFamily: "Arial" }}>
        <h1>Min profil</h1>
        <p>Fejl ved hentning af bud.</p>
        <p>{bidsError.message}</p>
      </main>
    );
  }

  const bidItemIds = [...new Set((myBids || []).map((bid) => bid.item_id))];

  let items: any[] = [];

  if (bidItemIds.length > 0) {
    const { data: fetchedItems, error: itemsError } = await supabase
      .from("items")
      .select("id, auction_id, title, current_price, status")
      .in("id", bidItemIds);

    if (itemsError) {
      return (
        <main style={{ padding: "40px", fontFamily: "Arial" }}>
          <h1>Min profil</h1>
          <p>Fejl ved hentning af varer.</p>
          <p>{itemsError.message}</p>
        </main>
      );
    }

    items = fetchedItems || [];
  }

  const highestBidByItem = bidItemIds.map((itemId) => {
    const bidsForItem = (myBids || []).filter((bid) => bid.item_id === itemId);
    const highestBid = Math.max(...bidsForItem.map((bid) => Number(bid.amount)));

    const item = items.find((i) => i.id === itemId);

    return {
      itemId,
      title: item?.title || `Vare ${itemId}`,
      currentPrice: Number(item?.current_price || 0),
      myHighestBid: highestBid,
      status: item?.status || "unknown",
    };
  });

  const activeBids = highestBidByItem.filter(
    (item) => item.status === "active" && item.currentPrice === item.myHighestBid
  );

  const overbidItems = highestBidByItem.filter(
    (item) => item.status === "active" && item.currentPrice > item.myHighestBid
  );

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
          <h1 style={{ margin: 0, fontSize: "28px" }}>Min profil</h1>
          <p style={{ margin: "6px 0 0", color: "#d1d5db" }}>
            Overblik over dine bud
          </p>
        </div>

        <nav style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/auktioner" style={{ color: "white", textDecoration: "none" }}>
            Auktioner
          </Link>
          <Link href="/min-profil" style={{ color: "white", textDecoration: "none" }}>
            Min profil
          </Link>
        </nav>
      </header>

      <section style={{ padding: "40px" }}>
        <p style={{ marginBottom: "30px" }}>
          Logget ind som: <strong>{user.email}</strong>
        </p>

        <div style={{ display: "grid", gap: "30px" }}>
          <section
            style={{
              backgroundColor: "white",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
            }}
          >
            <h2 style={{ marginTop: 0 }}>Aktive bud</h2>

            {activeBids.length === 0 ? (
              <p>Du har ingen førende aktive bud lige nu.</p>
            ) : (
              <div style={{ display: "grid", gap: "16px" }}>
                {activeBids.map((item) => (
                  <div
                    key={item.itemId}
                    style={{
                      padding: "16px",
                      border: "1px solid #e5e7eb",
                      borderRadius: "10px",
                      backgroundColor: "#f9fafb",
                    }}
                  >
                    <p style={{ margin: "0 0 8px", fontWeight: 700 }}>
                      {item.title}
                    </p>
                    <p style={{ margin: "0 0 6px" }}>
                      Dit højeste bud: {item.myHighestBid}
                    </p>
                    <p style={{ margin: 0 }}>
                      Nuværende pris: {item.currentPrice}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section
            style={{
              backgroundColor: "white",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
            }}
          >
            <h2 style={{ marginTop: 0 }}>Varer hvor du er overbudt</h2>

            {overbidItems.length === 0 ? (
              <p>Du er ikke overbudt på nogen aktive varer lige nu.</p>
            ) : (
              <div style={{ display: "grid", gap: "16px" }}>
                {overbidItems.map((item) => (
                  <div
                    key={item.itemId}
                    style={{
                      padding: "16px",
                      border: "1px solid #fecaca",
                      borderRadius: "10px",
                      backgroundColor: "#fef2f2",
                    }}
                  >
                    <p style={{ margin: "0 0 8px", fontWeight: 700 }}>
                      {item.title}
                    </p>
                    <p style={{ margin: "0 0 6px" }}>
                      Dit højeste bud: {item.myHighestBid}
                    </p>
                    <p style={{ margin: 0 }}>
                      Nuværende pris: {item.currentPrice}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section
            style={{
              backgroundColor: "white",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
            }}
          >
            <h2 style={{ marginTop: 0 }}>Vundne auktioner</h2>
            <p>Kommer senere.</p>
          </section>

          <section
            style={{
              backgroundColor: "white",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
            }}
          >
            <h2 style={{ marginTop: 0 }}>Afsluttede bud</h2>
            <p>Kommer senere.</p>
          </section>

          <section
            style={{
              backgroundColor: "white",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
            }}
          >
            <h2 style={{ marginTop: 0 }}>Profiloplysninger</h2>
            <p>Kommer senere.</p>
          </section>

          <section
            style={{
              backgroundColor: "white",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
            }}
          >
            <h2 style={{ marginTop: 0 }}>Log ud</h2>

            <form action="/auth/signout" method="post">
              <button
                type="submit"
                style={{
                  backgroundColor: "#111827",
                  color: "white",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "15px",
                }}
              >
                Log ud
              </button>
            </form>
          </section>
        </div>
      </section>
    </main>
  );
}