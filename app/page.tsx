import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f3f5f8",
        minHeight: "100vh",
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
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              border: "2px solid white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "18px",
            }}
          >
            MT
          </div>

          <div>
            <h1 style={{ margin: 0, fontSize: "32px", lineHeight: 1 }}>
              MT Nuuk ApS
            </h1>
            <p
              style={{
                margin: "6px 0 0",
                color: "#d7deeb",
                fontSize: "16px",
              }}
            >
              Handel & Håndværk
            </p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <button
              style={{
                backgroundColor: "transparent",
                color: "white",
                border: "1px solid rgba(255,255,255,0.35)",
                padding: "8px 12px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              DA
            </button>
            <button
              style={{
                backgroundColor: "transparent",
                color: "white",
                border: "1px solid rgba(255,255,255,0.35)",
                padding: "8px 12px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              KL
            </button>
            <button
              style={{
                backgroundColor: "transparent",
                color: "white",
                border: "1px solid rgba(255,255,255,0.35)",
                padding: "8px 12px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              EN
            </button>
          </div>

          <nav style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "white", textDecoration: "none" }}>
              Forside
            </Link>
            <a href="#ydelser" style={{ color: "white", textDecoration: "none" }}>
              Ydelser
            </a>
            <Link href="/auktioner" style={{ color: "white", textDecoration: "none" }}>
              Auktion
            </Link>
            <a href="#kontakt" style={{ color: "white", textDecoration: "none" }}>
              Kontakt
            </a>
            <Link href="/admin" style={{ color: "white", textDecoration: "none" }}>
              Admin
            </Link>
          </nav>
        </div>
      </header>

      <section
        style={{
          position: "relative",
          minHeight: "650px",
          overflow: "hidden",
          background:
            "linear-gradient(rgba(7,21,45,0.35), rgba(7,21,45,0.55)), url('/hero-nuuk.jpg') center/cover no-repeat",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "90px 40px 120px",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div style={{ maxWidth: "760px", color: "white", paddingTop: "20px" }}>
            <h2
              style={{
                fontSize: "68px",
                lineHeight: 1.05,
                margin: "0 0 14px",
                fontWeight: 700,
              }}
            >
              MT Nuuk ApS
            </h2>

            <p
              style={{
                fontSize: "30px",
                margin: "0 0 20px",
                color: "#e8edf7",
              }}
            >
              Handel & Håndværk
            </p>

            <p
              style={{
                fontSize: "20px",
                lineHeight: 1.7,
                maxWidth: "700px",
                color: "#eef3fb",
                marginBottom: "34px",
              }}
            >
              Udlejning, handel og bemanding i Grønland med fokus på enkle løsninger,
              driftssikkerhed og professionel udførelse.
            </p>

            <Link
              href="/auktioner"
              style={{
                display: "inline-block",
                backgroundColor: "#1d4ed8",
                color: "white",
                textDecoration: "none",
                padding: "16px 28px",
                borderRadius: "14px",
                fontSize: "18px",
                fontWeight: 700,
                boxShadow: "0 12px 28px rgba(0,0,0,0.18)",
              }}
            >
              Se aktuelle auktioner
            </Link>
          </div>
        </div>

        <img
          src="/machine-left.png"
          alt="Lift til maskinudlejning"
          style={{
            position: "absolute",
            left: "4%",
            bottom: "35px",
            width: "clamp(240px, 24vw, 410px)",
            zIndex: 3,
            objectFit: "contain",
          }}
        />

        <img
          src="/machine-right.png"
          alt="Teleskoplæsser til maskinudlejning"
          style={{
            position: "absolute",
            right: "4%",
            bottom: "35px",
            width: "clamp(240px, 24vw, 410px)",
            zIndex: 3,
            objectFit: "contain",
          }}
        />
      </section>

      <section
        style={{
          background: "linear-gradient(180deg, #132a56 0%, #0f2348 100%)",
          color: "white",
          padding: "54px 40px 60px",
        }}
      >
        <div style={{ maxWidth: "1180px", margin: "0 auto", textAlign: "center" }}>
          <h3 style={{ fontSize: "46px", margin: "0 0 16px" }}>
            MT Nuuk ApS – din samarbejdspartner i Grønland
          </h3>
          <p
            style={{
              maxWidth: "940px",
              margin: "0 auto",
              fontSize: "20px",
              lineHeight: 1.7,
              color: "#e2e9f5",
            }}
          >
            Vi arbejder med entreprenørmaskiner, byggematerialer og bemanding til
            byggeprojekter. Hjemmesiden samler virksomhedsinformation og aktuelle auktioner ét sted.
          </p>
        </div>
      </section>

      <section
        id="ydelser"
        style={{
          maxWidth: "1260px",
          margin: "-34px auto 0",
          padding: "0 32px",
          position: "relative",
          zIndex: 5,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            backgroundColor: "white",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(15, 35, 72, 0.12)",
            border: "1px solid #e5e7eb",
          }}
        >
          <div style={{ padding: "34px 28px", borderRight: "1px solid #edf0f4" }}>
            <h4 style={{ marginTop: 0, fontSize: "30px", marginBottom: "14px" }}>
              Entreprenørmaskiner
            </h4>
            <p style={{ margin: 0, lineHeight: 1.7, fontSize: "18px", color: "#4b5563" }}>
              Udlejning af maskiner og materiel til bygge- og anlægsopgaver.
            </p>
          </div>

          <div style={{ padding: "34px 28px", borderRight: "1px solid #edf0f4" }}>
            <h4 style={{ marginTop: 0, fontSize: "30px", marginBottom: "14px" }}>
              Byggematerialer
            </h4>
            <p style={{ margin: 0, lineHeight: 1.7, fontSize: "18px", color: "#4b5563" }}>
              Handel med restpartier og forskellige typer byggematerialer.
            </p>
          </div>

          <div style={{ padding: "34px 28px" }}>
            <h4 style={{ marginTop: 0, fontSize: "30px", marginBottom: "14px" }}>
              Bemanding
            </h4>
            <p style={{ margin: 0, lineHeight: 1.7, fontSize: "18px", color: "#4b5563" }}>
              Udlejning og levering af arbejdskraft til byggeri og montage.
            </p>
          </div>
        </div>
      </section>

      <section
        id="kontakt"
        style={{
          maxWidth: "1260px",
          margin: "60px auto 0",
          padding: "0 40px 80px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.05fr 0.95fr",
            gap: "28px",
            alignItems: "stretch",
          }}
        >
          <div
            style={{
              background: "linear-gradient(180deg, #132a56 0%, #0f2348 100%)",
              color: "white",
              borderRadius: "24px",
              padding: "38px",
            }}
          >
            <h3 style={{ fontSize: "42px", margin: "0 0 20px", lineHeight: 1.15 }}>
              Kontakt os
            </h3>

            <div style={{ display: "grid", gap: "14px", fontSize: "20px", lineHeight: 1.6 }}>
              <p style={{ margin: 0 }}>Qussunnguaq 48</p>
              <p style={{ margin: 0 }}>3900 Nuuk, Grønland</p>
              <p style={{ margin: 0 }}>auktion@mt.nuuk.gl</p>
              <p style={{ margin: 0 }}>+299 12 34 56</p>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "white",
              borderRadius: "24px",
              padding: "34px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 18px 44px rgba(0,0,0,0.06)",
            }}
          >
            <h3 style={{ fontSize: "36px", margin: "0 0 22px" }}>Send en besked</h3>

            <div style={{ display: "grid", gap: "14px" }}>
              <input
                placeholder="Navn"
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  border: "1px solid #d1d5db",
                  fontSize: "17px",
                }}
              />
              <input
                placeholder="E-mail"
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  border: "1px solid #d1d5db",
                  fontSize: "17px",
                }}
              />
              <textarea
                placeholder="Besked"
                rows={5}
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  border: "1px solid #d1d5db",
                  fontSize: "17px",
                  resize: "vertical",
                }}
              />

              <button
                style={{
                  backgroundColor: "#1d4ed8",
                  color: "white",
                  border: "none",
                  padding: "16px 22px",
                  borderRadius: "12px",
                  fontSize: "18px",
                  fontWeight: 700,
                  cursor: "pointer",
                  width: "fit-content",
                }}
              >
                Send besked
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}