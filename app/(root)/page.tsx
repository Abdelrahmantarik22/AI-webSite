
import BookCard from "@/components/BookCard";
import HeroSection from "@/components/HeroSection";
import { sampleBooks } from "@/lib/constants";




export default function page() {
  return (
    <>
<HeroSection/>
    
<div className="px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3  max-w-6xl mx-auto gap-6">
  {sampleBooks.map((book) => (
    <BookCard key={book._id} bookcontent={book} />
  ))}
</div>

    </>

  );
}
  

