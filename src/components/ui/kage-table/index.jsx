"use client";

import deleteKage from "@/actions/delete-kage";
import updateKagePerson from "@/actions/update-kage";
import Link from "next/link";
import { useActionState, useEffect, useReducer} from "react";
import { FaPen, FaTrash } from "react-icons/fa";

function reducer(state, action) {
    switch(action.type) {
        case "showDeleteModal":
            return {
                ...state,
                whichForm: "delete",
                showModal: action.showModal,
                currentKage: action.currentKage
            }
        case "showUpdateModal" :
            return {
                ...state,
                whichForm: "update",
                showModal: "true",
                currentKage: action.currentKage
            }
        case "hideModal":
            return {
                ...state,
                currentKage: null,
                showModal:false
            }
    }
}

export default function KageTable({ kagepersoner }) {
    const [formState, formAction, isPending] = useActionState(deleteKage, null);
    const [updateFormState, updateFormAction] = useActionState(updateKagePerson, null);
    const [state, dispatch ] = useReducer(reducer, {
        showModal: false,
        currentKage: null,
        whichForm: "delete"

    });

    useEffect(function() {
        if (!formState) return;

        if (formState.success) dispatch({ type: "hideModal"})
    }, [formState]);

    useEffect(function () {
        if(!updateFormState) return;
        
        if (updateFormState.success) dispatch({ type: "hideModal"});
    }, [updateFormState]);

    return (
        <>
         <table>
                <thead>
                    <tr>
                        <th>Navn</th>
                        <th>Valg</th>
                    </tr>
                </thead>
                <tbody>
                    {kagepersoner.map(kageperson => [
                        <tr key={kageperson.id}>
                            <td>{kageperson.name}</td>
                            <td>
                                
                                <button type="button" onClick={() => { dispatch({ type: "showDeleteModal", currentKage: kageperson}) }}><FaTrash /></button>
                                { /*<button type="button" onClick={() => { dispatch({ type: "showUpdateModal", currentKage: kageperson}) }}><FaPen/></button> */}
                                <Link href={`/dashboard/update/${kageperson.id}`}><FaPen /></Link>
                            </td>
                        </tr>
                    ])}
                </tbody>
            </table>
            {state.showModal && state.whichForm === "delete" ? (
                <div className="w-[100dvw] h-[100dvh] backdrop-blur-[2px] fixed top-0 left-0 z-50 justify-center flex items-center">
                        <form className="w-[25rem] h-[10rem] bg-white box shadow-2xl rounded-[5px] p-[1rem] after:w-full after:bottom-0 after:top-0 after:h-0 " action={formAction}>
                            <span className="">Bekræft sletning</span>
					<p>Er du sikker på du vil slette "{state.currentKage?.name}"? Denne handling kan ikke fortrydes</p>
                            <button type="button" onClick={() => { dispatch({ type: "hideModal" }) }}>Annuller</button>
                            <input type="hidden" name="id" value={state.currentKage?.id} readOnly />
                            <button type="submit" >Bekræft</button>
                        </form>
            </div>) : null}
            {state.showModal && state.whichForm === "update" ? (
                <div  className="w-[100dvw] h-[100dvh] backdrop-blur-[2px] fixed top-0 left-0 z-50 justify-center flex items-center">
                <form className="w-[25rem] h-[10rem] bg-white box shadow-2xl rounded-[5px] p-[1rem] after:w-full after:bottom-0 after:top-0 after:h-0" action={updateFormAction}> 
                    <span className="">Rediger en kageperson</span>
                     <div>
                <label>
                    <span >Navn: </span>
                    <input className="border-black border-2" type="text" name="name"defaultValue={state?.currentKage?.name}/>
                </label>
            </div>
            <div>
                <label>
                    <span >Dej: </span>
                    <input className="border-black border-2" type="text" name="dough" defaultValue={state?.currentKage?.dough} />
                </label>
            </div>
            <div>
                <label>
                    <span>topping: </span>
                    <input className="border-black border-2" type="text" name="topping" defaultValue={state?.currentKage?.topping} />
                </label>
            </div>
            <div>
                <label>
                    <span>Pris: </span>
                    <input className="border-black border-2" type="number" name="price" defaultValue={state?.currentKage?.price} />
                </label>
            </div>
                    <input type="hidden" name="id" value={state.currentKage?.id} readOnly />
                    <input type="hidden" name="slug" value={state.currentKage?.slug} readOnly />
                    <button type="button" onClick={() => { dispatch({ type: "hideModal" }) }}>Annuller</button>
                    <button type="submit">Gem</button>
                </form>
                </div>
            ) : null}
            </>
    )
}