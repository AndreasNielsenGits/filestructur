import formatCurrency from "@/utils/currency";
import Link from "next/link";

export default function KageCard({kageperson}) {
    return (
        <Link href={`/kageperson/${kageperson.slug}`}>
            <article>
                <h2>{kageperson.name}</h2>
                <span>{formatCurrency(kageperson.price)}</span>
            </article>
        </Link>
    )
    
}