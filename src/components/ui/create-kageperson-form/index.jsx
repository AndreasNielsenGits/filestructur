"use client";

import CreateKageperson from "@/actions/create-kageperson";
import { useActionState, useEffect, useState } from "react";

export default function CreateKagepersonForm() {
    const [formState, formAction, isPending] = useActionState(CreateKageperson)
    const [slug, setSlug] = useState("");
    
    useEffect(function() {
        console.log(formState)
    }, [formState])

    function slugGenerator(event) {
        const form = event.target.form;
        const name = form.name.value;
        const dough = form.dough.value;

        setSlug(`${dough}-${name}` .toLowerCase().replaceAll(" ", "-"));
    }

    return (
        <form action={formAction}>
            <div>
                <label>
                    <span >Navn: </span>
                    <input className="border-black border-2" type="text" name="name" onChange={slugGenerator} defaultValue={formState?.data?.name}/>
                    <input className="border-black border-2" type="text" name="slug" readOnly value={slug}/>
                </label>
            </div>
            <div>
                <label>
                    <span >Dej: </span>
                    <input className="border-black border-2" type="text" name="dough" onChange={slugGenerator} defaultValue={formState?.data?.dough} />
                </label>
            </div>
            <div>
                <label>
                    <span>topping: </span>
                    <input className="border-black border-2" type="text" name="topping" defaultValue={formState?.data?.topping} />
                </label>
            </div>
            <div>
                <label>
                    <span>Pris: </span>
                    <input className="border-black border-2" type="text" name="price" defaultValue={formState?.data?.price} />
                </label>
            </div>
            <button type="submit">opret</button>
        </form>
    )
}