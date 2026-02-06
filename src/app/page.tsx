import { getBillionaires } from "@/lib/billions";
import BillionaireCard from "@/components/BillionaireCard";
import styles from "./page.module.css";

export default async function Home() {
  const billionaire = await getBillionaires();
  return (
    <main className={styles.main}>
      <section className={styles.grid}>
        {billionaire.map((p) => (
          <BillionaireCard key={p.id} person={p} />
        ))}
      </section>
    </main>
  );
}
