"use client";

import updateWithPatch from "@/actions/update-with-patch-kageperson";
import { useActionState } from "react";

export default function UpdateForm({ kageperson }) {
    const [formState, formAction] = useActionState(updateWithPatch, null);

	return (
		<form className="confirmDeleteModal" action={formAction}>
			<div>
				<label>
					<span>Navn</span>
					<input type="text" name="name" defaultValue={kageperson.name} />
					<input type="hidden" name="old_price"  defaultValue={kageperson.name} readOnly />

				</label>
			</div>
			<div>
				<label>
					<span>Dej</span>
					<input type="text" name="dough" defaultValue={kageperson.dough} />
                    <input type="hidden" name="old_price"  defaultValue={kageperson.name} readOnly />
				</label>
			</div>
			<div>
				<label>
					<span>Glasur</span>
					<input type="text" name="topping" defaultValue={kageperson.topping} />
                    <input type="hidden" name="old_price"  defaultValue={kageperson.name} readOnly />
				</label>
			</div>
			<div>
				<label>
					<span>Pris</span>
					<input type="number" name="price" defaultValue={kageperson.price} />
                    <input type="hidden" name="old_price"  defaultValue={kageperson.name} readOnly />
				</label>
			</div>
			<input type="hidden" name="id" value={kageperson.id} readOnly />
			<button type="button" onClick={() => { }}>Annuller</button>
			<button type="submit">Gem</button>
		</form>
	);
}