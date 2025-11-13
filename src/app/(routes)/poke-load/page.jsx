"use client";

import useFetch from "@/app/hooks/use-fetch";
import { useEffect, useState } from "react";

export default function PokePage() {
    const observedRef = useRef(null);
    const [offset, setOffset] = useState(0);
    const {data} = useFetch(`pokemon?limit=40&oddset=${offset}`, "https://pokeapi.co/api/v2");
    const [list, setList] = useState(data?.results);

    function callback(entries) {
        const [entry] = entries;


        if (entry.isIntersecting) setOffset(offset + 40);
    }

    useEffect(function () {
        if (!data) return;

        const observer = new IntersectionObserver(callback, {
            root: null,
            rootMargin: "0px",
            scrollMargin: "0px",
            threshold: 1.0
        });
    observedRef.current && observer.observe(observedRef.current)

        return () => observer.disconnect()
        
    }, [offset, data]);

    return (
        <>
            <h1>Pokemon</h1>
            <ul>
                {list && list.results.map((pokemon, index) => {
                    return <li ref={index === 39 ? observedRef : null} key={pokemon.name}>{pokemon.name}</li>
                })}
            </ul>
        </>
    )
}
