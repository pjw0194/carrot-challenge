import { notFound } from "next/navigation";
import styles from "./page.module.css";
import { getBillionaire, getBillionaires } from "@/lib/billions";
import Image from "next/image";

export async function generateStaticParams() {
  const people = await getBillionaires();
  return people.map((p) => ({ id: p.id }));
}

function formatWorth(netWorth: number) {
  const billion = netWorth / 1000;
  return `${billion.toFixed(1)}B`;
}

function isValidImageSrc(src?: string): src is string {
  if (!src) return false;
  if (src === "https:undefined") return false;
  return true;
}

export default async function PersonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  try {
    const p = await getBillionaire(id);
    return (
      <main className={styles.main}>
        <div className={styles.hero}>
          {isValidImageSrc(p.squareImage) && (
            <Image
              className={styles.avatar}
              src={p.squareImage}
              width={416}
              height={416}
              alt={p.name}
            />
          )}
          <div className={styles.info}>
            <h1 className={styles.name}>{p.name}</h1>
            <p className={styles.meta}>
              #{p.position ?? "?"} · {p.country ?? "Unknown"}{" "}
              {p.state ? `· ${p.state}` : ""} {p.city ? `· ${p.city}` : ""}
            </p>

            <div className={styles.badges}>
              <span className={styles.badge}>
                Net worth: {formatWorth(p.netWorth)}
              </span>
              <span className={styles.badgeSub}>
                {p.industries?.slice(0, 4).join(" · ")}
              </span>
            </div>
          </div>
        </div>

        {(p.bio?.length ?? 0) > 0 && (
          <section className={styles.section}>
            <h2 className={styles.h2}>Bio</h2>
            <ul className={styles.list}>
              {p.bio!.map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>
          </section>
        )}

        {(p.financialAssets?.length ?? 0) > 0 && (
          <section className={styles.section}>
            <h2 className={styles.h2}>Assets (Top)</h2>
            <div className={styles.assets}>
              {p.financialAssets!.slice(0, 6).map((a, idx) => (
                <div key={idx} className={styles.assetCard}>
                  <div className={styles.assetTop}>
                    <strong>{a.companyName ?? "Unknown"}</strong>
                    <span className={styles.assetTicker}>{a.ticker ?? ""}</span>
                  </div>
                  <p className={styles.assetMeta}>
                    {a.exchange ? `${a.exchange} · ` : ""}
                    {a.currencyCode ?? "USD"}
                  </p>
                  <p className={styles.assetNums}>
                    Shares: {a.numberOfShares?.toLocaleString() ?? "-"}
                    {typeof a.exerciseOptionPrice === "number"
                      ? ` · Exercise Price: ${a.exerciseOptionPrice}`
                      : ""}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    );
  } catch {
    notFound();
  }
}
