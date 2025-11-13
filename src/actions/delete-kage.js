"use server";

import { cookies } from "next/headers";
import { success } from "zod";

export default async function deleteKage(prevState, formData) {
    const id = formData.get("id");

    const cookieStore = await cookies();
    const access_token = cookieStore.get("hallojsovs")
    
    const response = await fetch("http://localhost:4000/kagepersoner/" + id, {
        headers: {
            Authorization: "Bearer " + access_token.value
        },
        method: "DELETE"
    });

   if (response.status !== 201) return {
           success: false,
           errors: ["Noget gik galt. Prøv igen"]
       }
   
       revalidatePath("http://localhost:3000/dashboard"); // runs fetch again
   
       return await response.json();
}