"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import z from "zod";

export default async function updateWithPatch(prevState, formData) {
	const { id, name, old_name, dough, old_dough, topping, old_topping, price, old_price } = Object.fromEntries(formData);

	const newValues = {};

	if (name !== old_name) newValues.name = name;
	if (dough !== old_dough) newValues.dough = dough;
	if (topping !== old_topping) newValues.topping = topping;
	if (price !== old_price) newValues.price = price;

	if (!Object.keys(newValues).length) return {
		success: true,
		data: {
			name,
			dough,
			topping,
			price,
			id
		}
	}

	const schema = z.object({
		name: z.optional(z.string().min(1, { message: "Navn skal udfyldes" })),
		dough: z.optional(z.string().min(1, { message: "Dej skal udfyldes" })),
		topping: z.optional(z.string().min(1, { message: "Glasur skal udfyldes" })),
		price: z.optional(z.string().min(1, { message: "Pris skal udfyldes" })),
	});

	const validated = schema.safeParse(newValues);

	if (!validated.success) return {
		...validated,
		...(z.treeifyError(validated.error))
	}

	if (newValues.price) newValues.price = parseFloat(newValues.price);

	const cookieStore = await cookies();
	const access_token = cookieStore.get("hallojsovs");

	const response = await fetch(`http://localhost:4000/kagepersoner/${id}`, {
		headers: {
			Authorization: "Bearer " + access_token.value
		},
		method: "PATCH",
		body: JSON.stringify(newValues)
	});

	if (response.status !== 200) return {
		success: false,
		errors: ["Noget gak galt på slavemaskinen, prøv igen."]
	}

	revalidatePath(`http://localhost:3000/dashboard/update/${id}`);

	return {
		...validated,
		data: newValues,
	}
}