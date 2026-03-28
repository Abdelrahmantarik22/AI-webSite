import Image from 'next/image';
import Link from 'next/link';



export default function BookCard({bookcontent}:BookCardProps) {
 console.log(bookcontent.slug);
 
    return (
    <Link href={`/books/${bookcontent.slug}`}  className="mx-auto">
        
 
<div className="bg-neutral-primary-soft block max-w-sm p-6 bg-amber-50 hover:-translate-y-0.5 duration-300 transition-all  border border-default rounded-base shadow-xs w-72 h-90 rounded-2xl">
  
    <Image width={220} height={220} className="rounded-xl w-60 h-60 mx-auto" src={bookcontent.coverURL} alt={bookcontent.title} />
  
  
    <h5 className="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading line-clamp-1 ">{bookcontent.title}</h5>
  
  <p className="mb-6 text-body">{bookcontent.author}</p>

</div>





    </Link>
  )
}
