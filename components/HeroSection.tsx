import Image from "next/image";
import Link from "next/link";



export default function HeroSection() {
  return (
 
<section id="heroSection" className="w-full px-6 py-8">
      <div className="max-w-6xl mx-auto bg-[#EAD9C5] rounded-2xl p-8 flex text-center md:text-start items-center justify-between gap-6 flex-col md:flex-row">

        {/* LEFT */}
        <div className="flex-1 ">
          <h1 className="text-3xl font-semibold text-gray-900 mb-3 text-start">
            Your Library
          </h1>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Convert your books into interactive AI conversations.
            <br />
            Listen, learn, and discuss your favorite reads.
          </p>
<Link href={'/add/new'} className="cursor-pointer mx-auto">
          <button  className="bg-main flex items-center gap-2 w-full md:w-fit justify-center  px-5 py-2 rounded-lg shadow-sm hover:shadow-md transition cursor-pointer">
            <span className="text-xl">+</span>
            <span className="font-medium">Add new book</span>
          </button>
</Link>
        </div>

        {/* CENTER */}
        <div className="flex-1 flex justify-center">
          <Image
            src="/illest.png" // حط الصورة هنا
            alt="Books Illustration"
            width={420}
            height={420}
            className="object-contain filter contrast-150 saturate-50 brightness-110 grayscale-20"
           
          />


     
        </div>

        {/* RIGHT */}
        <div className="flex-1 flex md:justify-end w-full">
          <div className="bg-background rounded-xl p-5 md:w-55 w-full shadow-sm space-y-4">

            {/* Step 1 */}
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 flex items-center justify-center rounded-full border text-sm">
                1
              </div>
              <div>
                <p className="font-medium  text-sm">Upload PDF</p>
                <p className="text-xs text-gray-500">
                  Add your book file
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 flex items-center justify-center rounded-full border text-sm">
                2
              </div>
              <div>
                <p className="font-medium text-sm">AI Processing</p>
                <p className="text-xs text-gray-500">
                  We analyze the content
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 flex items-center justify-center rounded-full border text-sm">
                3
              </div>
              <div>
                <p className="font-medium text-sm">Voice Chat</p>
                <p className="text-xs text-gray-500">
                  Discuss with AI
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
    )
}