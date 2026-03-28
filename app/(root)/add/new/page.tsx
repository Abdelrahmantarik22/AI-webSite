import UploadForm from '@/components/UploadForm'
import React from 'react'

export default function AddBook() {
  return (
    <section id='addBook' className='container py-20'>
      <div className='mx-auto max-w-180 space-y-10'>


<section className='flex flex-col gap-5 text-center'>

<h1 className='page-title-xl'>Add New Book </h1>
<p className='subtitle'> Upload a PDF to generate your interactive interview</p>

</section>
<UploadForm/>
      </div>
    </section>
  )
}
