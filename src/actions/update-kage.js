"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import z, { success } from "zod";

export default async function updateKagePerson(prevState, formData) {
    const{id, name, dough, topping, price, slug } = Object.fromEntries(formData)
   

    const schema = z.object({
        name: z.string().min(1, {message: "Navn skal udfyldes"}),
        dough: z.string().min(1, {message: "Dej skal udfyldes"}),
        topping: z.string().min(1, {message: "Glasur skal udfyldes"}),
        price: z.string().min(1, {message: "Pris skal udfyldes"}),
        slug: z.string().min(1, {message: "Der er sket en fejl. Prøv at lukke vinduet"}),
        id: z.string().min(1, {message: "Der er sket en fejl. Prøv at lukke vinduet"})
        })

        const validated = schema.safeParse({
            name, dough, topping, price, id, slug
        });

        if (!validated.success) return {
            ...validated,
            ...(z.treeifyError(validated.error))
        }


    const cookieStore = await cookies();
    const access_token = cookieStore.get("hallojsovs")
    
    const response = await fetch("http://localhost:4000/kagepersoner/" + id, {
        headers: {
            Authorization: "Bearer " + access_token.value
        },
        method: "PUT",
        body: JSON.stringify({
            name: validated.data.name,
            dough: validated.data.dough,
            topping: validated.data.topping,
            slug: validated.data.slug,
            price: parseFloat(validated.data.price),
        })
    });

   if (response.status !== 200) return {
           success: false,
           errors: ["Noget gik galt. Prøv igen"]
       }
       
   
       revalidatePath("http://localhost:3000/dashboard"); // runs fetch again
   
       return validated;

}