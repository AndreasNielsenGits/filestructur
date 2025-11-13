import Paragraph from "@/components/typography/paragraph";
import KageCard from "@/ui/kagecard";

export const metadata ={
  title: "Hjem"
}

export default async function Home() {
  const response = await fetch("http://localhost:4000/kagepersoner");
  const json = await response.json();

  return (
    <>
    <Paragraph> hello </Paragraph>
    <ul>
    {json.map(kageperson => (
    <li key={kageperson.id}>
      <KageCard kageperson={kageperson} /> 
    </li>
  ))}
  </ul>
    </>
  )
}
