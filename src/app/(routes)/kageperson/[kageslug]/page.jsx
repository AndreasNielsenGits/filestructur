import formatCurrency from "@/utils/currency";

export async function generateMetadata({params}) {
     const {kageslug} = await params;

    const response = await fetch(`http://localhost:4000/kagepersoner?slug=${kageslug}`);
    const json = (await response.json())[0];

    return {
        title: json.name
    }
}

export default async function KagepersonPage({ params }) {
   
    const {kageslug} = await params;

    const response = await fetch(`http://localhost:4000/kagepersoner?slug=${kageslug}`)
    const json = (await response.json())[0];


    return (
        <>
            <h2 className="font-[]">{json.name}</h2>
            <span>{formatCurrency(json.price)}</span>
            <ul>
                <li>{json.dough}</li>
                <li>{json.toppoing}</li>
            </ul>
        </>
    )
}