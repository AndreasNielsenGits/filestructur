"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import z from "zod";

export default async function CreateKageperson(prevState, formData) {
    const name = formData.get("name")
    const slug = formData.get("slug")
    const dough = formData.get("dough")
    const topping = formData.get("topping")
    const price = formData.get("price")

    const schema = z.object ({
        name: z.string().min(1, {message: "Navn skal udfyldes"}).max(50, { message: "Maks 50 tegn"}),
        slug: z.string().min(1, {message: "Slug skal være udfyldes"}),
        dough: z.string().min(1, {message: "Dej skal være udfyldes"}),
        topping: z.string().min(1, {message: "topping skal være udfyldes"}),
        price: z.string().min(1, {message: "pris skal udfyldes"}),
    })
    const validated = schema.safeParse({
        name,
        slug,
        dough,
        topping,
        price
    });

    if (!validated.success) return{
        ...validated,
        ...(z.treeifyError(validated.error))
}

    const cookieStore = await cookies();
    const access_token = cookieStore.get("hallojsovs");

    const response = await fetch ("http://localhost:4000/kagepersoner", {
headers: {
    Authorization: "Bearer " + access_token.value
},
method: "POST",
body: JSON.stringify ({
    name: validated.data.name,
    slug: validated.data.slug,
    dough: validated.data.dough,
    topping: validated.data.topping,
    price: parseFloat(validated.data.price)
})
    });

    if (response.status !== 201) return {
        success: false,
        errors: ["Noget gik galt. Prøv igen"]
    }

    revalidatePath("http://localhost:3000/dashboard"); // runs fetch again

    return await response.json();
}