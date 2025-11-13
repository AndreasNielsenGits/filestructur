import Image from "next/image";

export default async function LazyLoadingPage() {
    return (
        <div>
            <Image src="/images/cat0.webp" witdh="400" height="400" alt="" placeholder="blur" blurDataURL="" quality={50}/>
            <Image src="/images/cat1.webp" witdh="400" height="400" alt="" />
            <Image src="/images/cat2.webp" witdh="400" height="400" alt="" />
            <Image src="/images/cat3.webp" witdh="400" height="400" alt="" />
            <Image src="/images/cat4.webp" witdh="400" height="400" alt="" />
            <Image src="/images/cat5.webp" witdh="400" height="400" alt="" />
            <Image src="/images/cat6.webp" witdh="400" height="400" alt="" />
            <Image src="/images/cat7.webp" witdh="400" height="400" alt="" />
            <Image src="/images/cat8.webp" witdh="400" height="400" alt="" />
            <Image src="/images/cat9.webp" witdh="400" height="400" alt="" priority={true}/>
        </div>
    )
}