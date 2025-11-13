"use client";
import useFetch from "@/app/hooks/use-fetch";

 

export default function CustomHookPage() {
    const {data, error, loading} = useFetch(["kagepersoner"]);r

    
    return (
        <>
        {loading && <p>Indlæser...</p>} {/*conditinal redering */}
        {error && <p>Noget gik galt!</p>}
        <ul>
            {data && data.map(kage => <li key={kage.id}>{kage.name}</li>)}
        </ul>
        </>
    );
}