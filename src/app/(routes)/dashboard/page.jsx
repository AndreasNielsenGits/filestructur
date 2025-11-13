import CreateKagepersonForm from "@/components/ui/create-kageperson-form";
import KageTable from "@/components/ui/kage-table";

export default async function DashboardPage(){
    const response = await fetch("http://localhost:4000/kagepersoner")
    const json = await response.json();

    return (
        <>
            <h1>Opret en ny kageperson</h1>
            <CreateKagepersonForm />
           <KageTable kagepersoner={json}/> 
        </>
    )
}