import Link from "next/link";
import type { Billionaire } from "@/lib/types";
import Image from "next/image";
import styles from "./BillionaireCard.module.css";

function formatWorth(netWorth: number) {
  const billion = netWorth / 1000;
  return `${billion.toFixed(1)}B`;
}

function isValidImageSrc(src?: string): src is string {
  if (!src) return false;
  if (src === "https:undefined") return false;
  return true;
}

export default function BillionaireCard({ person }: { person: Billionaire }) {
  const { id, name, squareImage } = person;

  return (
    <Link href={`/person/${id}`} className={styles.card}>
      {isValidImageSrc(squareImage) ? (
        <Image
          className={styles.image}
          src={squareImage}
          width={220}
          height={220}
          alt={name}
        />
      ) : (
        <div className={styles.placeholder}>👤</div>
      )}
      <div className={styles.content}>
        <h3 className={styles.name}>{name}</h3>
        <div className={styles.meta}>
          {formatWorth(person.netWorth)} /{" "}
          {person.industries?.[0]}
        </div>
      </div>
    </Link>
  );
}
