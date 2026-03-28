// // "use client";

// // import { useForm } from "react-hook-form";
// // import { zodResolver } from "@hookform/resolvers/zod";
// // import { z } from "zod";
// // import { useState } from "react";
// // import { Upload, Image as ImageIcon, X } from "lucide-react";

// // const formSchema = z.object({
// //   pdf: z
// //     .any()
// //     .refine((file) => file?.length === 1, "PDF is required")
// //     .refine((file) => file?.[0]?.size <= 50 * 1024 * 1024, "Max 50MB"),
// //   cover: z.any().optional(),
// //   title: z.string().min(2, "Title is required"),
// //   author: z.string().min(2, "Author name is required"),
// //   voice: z.enum(["Dave", "Daniel", "Chris", "Rachel", "Sarah"]),
// // });

// // type FormData = z.infer<typeof formSchema>;

// // export default function BookUploadForm() {
// //   const [pdfFile, setPdfFile] = useState<File | null>(null);
// //   const [coverFile, setCoverFile] = useState<File | null>(null);

// //   const {
// //     register,
// //     handleSubmit,
// //     setValue,
// //     formState: { errors },
// //     watch,
// //   } = useForm<FormData>({
// //     resolver: zodResolver(formSchema),
// //   });

// //   const selectedVoice = watch("voice");

// //   const onSubmit = (data: FormData) => {
// //     console.log(data);
// //   };

// //   const handleFileChange = (
// //     e: React.ChangeEvent<HTMLInputElement>,
// //     type: "pdf" | "cover"
// //   ) => {
// //     const file = e.target.files?.[0];
// //     if (!file) return;

// //     if (type === "pdf") {
// //       setPdfFile(file);
// //       setValue("pdf", e.target.files);
// //     } else {
// //       setCoverFile(file);
// //       setValue("cover", e.target.files);
// //     }
// //   };

// //   const removeFile = (type: "pdf" | "cover") => {
// //     if (type === "pdf") {
// //       setPdfFile(null);
// //       setValue("pdf", null);
// //     } else {
// //       setCoverFile(null);
// //       setValue("cover", null);
// //     }
// //   };

// //   return (
// //     <form
// //       onSubmit={handleSubmit(onSubmit)}
// //       className="max-w-2xl mx-auto bg-[#f5efe6] p-8 rounded-xl shadow-md space-y-8"
// //     >
// //       {/* PDF Upload */}
// //       <div>
// //         <label className="form-label">Book PDF File</label>

// //         {!pdfFile ? (
// //           <label className="upload-dropzone">
// //             <Upload className="w-6 h-6 mb-2 text-gray-500" />
// //             <p>Click to upload PDF</p>
// //             <span className="text-sm text-gray-500">
// //               PDF file (max 50MB)
// //             </span>
// //             <input
// //               type="file"
// //               accept="application/pdf"
// //               hidden
// //               onChange={(e) => handleFileChange(e, "pdf")}
// //             />
// //           </label>
// //         ) : (
// //           <div className="file-preview">
// //             <span>{pdfFile.name}</span>
// //             <button type="button" onClick={() => removeFile("pdf")}>
// //               <X size={16} />
// //             </button>
// //           </div>
// //         )}

// //         {errors.pdf && <p className="text-red-500">{errors.pdf.message as string}</p>}
// //       </div>

// //       {/* Cover Upload */}
// //       <div>
// //         <label className="form-label">Cover Image (Optional)</label>

// //         {!coverFile ? (
// //           <label className="upload-dropzone">
// //             <ImageIcon className="w-6 h-6 mb-2 text-gray-500" />
// //             <p>Click to upload cover image</p>
// //             <span className="text-sm text-gray-500">
// //               Leave empty to auto-generate from PDF
// //             </span>
// //             <input
// //               type="file"
// //               accept="image/*"
// //               hidden
// //               onChange={(e) => handleFileChange(e, "cover")}
// //             />
// //           </label>
// //         ) : (
// //           <div className="file-preview">
// //             <span>{coverFile.name}</span>
// //             <button type="button" onClick={() => removeFile("cover")}>
// //               <X size={16} />
// //             </button>
// //           </div>
// //         )}
// //       </div>

// //       {/* Title */}
// //       <div>
// //         <label className="form-label">Title</label>
// //         <input
// //           {...register("title")}
// //           placeholder="ex: Rich Dad Poor Dad"
// //           className="form-input"
// //         />
// //         {errors.title && (
// //           <p className="text-red-500">{errors.title.message}</p>
// //         )}
// //       </div>

// //       {/* Author */}
// //       <div>
// //         <label className="form-label">Author Name</label>
// //         <input
// //           {...register("author")}
// //           placeholder="ex: Robert Kiyosaki"
// //           className="form-input"
// //         />
// //         {errors.author && (
// //           <p className="text-red-500">{errors.author.message}</p>
// //         )}
// //       </div>

// //       {/* Voice Selector */}
// //       <div>
// //         <label className="form-label">Choose Assistant Voice</label>

// //         <div className="space-y-4">
// //           <div>
// //             <p className="text-sm text-gray-600 mb-2">Male Voices</p>
// //             <div className="grid grid-cols-3 gap-4">
// //               {["Dave", "Daniel", "Chris"].map((voice) => (
// //                 <label key={voice} className="voice-selector-option">
// //                   <input
// //                     type="radio"
// //                     value={voice}
// //                     {...register("voice")}
// //                     hidden
// //                   />
// //                   <span
// //                     className={`block ${
// //                       selectedVoice === voice ? "selected" : ""
// //                     }`}
// //                   >
// //                     {voice}
// //                   </span>
// //                 </label>
// //               ))}
// //             </div>
// //           </div>

// //           <div>
// //             <p className="text-sm text-gray-600 mb-2">Female Voices</p>
// //             <div className="grid grid-cols-2 gap-4">
// //               {["Rachel", "Sarah"].map((voice) => (
// //                 <label key={voice} className="voice-selector-option">
// //                   <input
// //                     type="radio"
// //                     value={voice}
// //                     {...register("voice")}
// //                     hidden
// //                   />
// //                   <span
// //                     className={`block ${
// //                       selectedVoice === voice ? "selected" : ""
// //                     }`}
// //                   >
// //                     {voice}
// //                   </span>
// //                 </label>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         {errors.voice && (
// //           <p className="text-red-500">{errors.voice.message}</p>
// //         )}
// //       </div>

// //       {/* Submit */}
// //       <button
// //         type="submit"
// //         className="w-full bg-[#6b4f3b] text-white py-3 rounded-lg hover:bg-[#5a3f2e]"
// //       >
// //         Begin Synthesis
// //       </button>
// //     </form>
// //   );
// // }


// "use client";

// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import { useState } from "react";
// import { Upload, Image as ImageIcon, X } from "lucide-react";

// const schema = z.object({
//   pdf: z.any().refine((f) => f?.length === 1, "PDF required"),
//   cover: z.any().optional(),
//   title: z.string().min(1),
//   author: z.string().min(1),
//   voice: z.enum(["Dave", "Daniel", "Chris", "Rachel", "Sarah"]),
// });

// type FormData = z.infer<typeof schema>;

// export default function BookUploadForm() {
//   const [pdf, setPdf] = useState<File | null>(null);
//   const [cover, setCover] = useState<File | null>(null);

//   const {
//     register,
//     setValue,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm<FormData>({
//     resolver: zodResolver(schema),
//   });

//   const selectedVoice = watch("voice");

//   const handleFile = (
//     e: React.ChangeEvent<HTMLInputElement>,
//     type: "pdf" | "cover"
//   ) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (type === "pdf") {
//       setPdf(file);
//       setValue("pdf", e.target.files);
//     } else {
//       setCover(file);
//       setValue("cover", e.target.files);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#efe7dc] flex items-center justify-center p-6">
//       <form
//         onSubmit={handleSubmit(console.log)}
//         className="w-full max-w-xl bg-[#f7f2ea] border border-[#e5dccf] rounded-xl p-8 space-y-8"
//       >
//         {/* PDF */}
//         <div>
//           <p className="section-title">Book PDF File</p>

//           {!pdf ? (
//             <label className="dropzone">
//               <Upload className="icon" />
//               <p className="drop-title">Click to upload PDF</p>
//               <span className="drop-hint">PDF file (max 50MB)</span>
//               <input
//                 type="file"
//                 hidden
//                 accept="application/pdf"
//                 onChange={(e) => handleFile(e, "pdf")}
//               />
//             </label>
//           ) : (
//             <div className="file-box">
//               <span>{pdf.name}</span>
//               <button onClick={() => setPdf(null)} type="button">
//                 <X size={16} />
//               </button>
//             </div>
//           )}
//           {errors.pdf && <p className="error">{errors.pdf.message as string}</p>}
//         </div>

//         {/* Cover */}
//         <div>
//           <p className="section-title">Cover Image (Optional)</p>

//           {!cover ? (
//             <label className="dropzone">
//               <ImageIcon className="icon" />
//               <p className="drop-title">Click to upload cover image</p>
//               <span className="drop-hint">
//                 Leave empty to auto-generate from PDF
//               </span>
//               <input
//                 type="file"
//                 hidden
//                 accept="image/*"
//                 onChange={(e) => handleFile(e, "cover")}
//               />
//             </label>
//           ) : (
//             <div className="file-box">
//               <span>{cover.name}</span>
//               <button onClick={() => setCover(null)} type="button">
//                 <X size={16} />
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Title */}
//         <div>
//           <p className="section-title">Title</p>
//           <input
//             {...register("title")}
//             placeholder="ex: Rich Dad Poor Dad"
//             className="input"
//           />
//         </div>

//         {/* Author */}
//         <div>
//           <p className="section-title">Author Name</p>
//           <input
//             {...register("author")}
//             placeholder="ex: Robert Kiyosaki"
//             className="input"
//           />
//         </div>

//         {/* Voices */}
//         <div>
//           <p className="section-title">Choose Assistant Voice</p>

//           <div className="space-y-4">
//             <div>
//               <p className="sub">Male Voices</p>
//               <div className="grid grid-cols-3 gap-3">
//                 {["Dave", "Daniel", "Chris"].map((v) => (
//                   <label key={v}>
//                     <input hidden type="radio" value={v} {...register("voice")} />
//                     <div
//                       className={`voice ${
//                         selectedVoice === v ? "voice-active" : ""
//                       }`}
//                     >
//                       {v}
//                     </div>
//                   </label>
//                 ))}
//               </div>
//             </div>

//             <div>
//               <p className="sub">Female Voices</p>
//               <div className="grid grid-cols-2 gap-3">
//                 {["Rachel", "Sarah"].map((v) => (
//                   <label key={v}>
//                     <input hidden type="radio" value={v} {...register("voice")} />
//                     <div
//                       className={`voice ${
//                         selectedVoice === v ? "voice-active" : ""
//                       }`}
//                     >
//                       {v}
//                     </div>
//                   </label>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Button */}
//         <button className="submit-btn">Begin Synthesis</button>
//       </form>
//     </div>
//   );
// }



















'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

// 1. Define the Zod Schema
const formSchema = z.object({
  pdf: z.custom<FileList>()
    .refine((files) => files && files.length > 0, 'PDF file is required')
    .refine((files) => files?.[0]?.size <= 50 * 1024 * 1024, 'Max file size is 50MB'),
  coverImage: z.custom<FileList>().optional(),
  title: z.string().min(1, 'Title is required'),
  author: z.string().min(1, 'Author name is required'),
  voice: z.enum(['dave', 'daniel', 'chris', 'rachel', 'sarah'], {
    required_error: 'Please select an assistant voice',
  }),
});

type FormValues = z.infer<typeof formSchema>;

// Mock data for voices based on the screenshot
const VOICES = {
  male: [
    { id: 'dave', name: 'Dave', desc: 'Young male, British-Essex, casual & conversational' },
    { id: 'daniel', name: 'Daniel', desc: 'Middle-aged male, British, authoritative but warm' },
    { id: 'chris', name: 'Chris', desc: 'Male, casual & easy-going' },
  ],
  female: [
    { id: 'rachel', name: 'Rachel', desc: 'Young female, American, calm & clear' },
    { id: 'sarah', name: 'Sarah', desc: 'Young female, American, soft & approachable' },
  ],
};

export default function BookUploadForm() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      voice: 'rachel', // Default selection from screenshot
    },
  });

  const pdfFiles = watch('pdf');
  const coverFiles = watch('coverImage');

  const onSubmit = async (data: FormValues) => {
    console.log('Form Submitted:', {
      pdf: data.pdf?.[0]?.name,
      coverImage: data.coverImage?.[0]?.name,
      title: data.title,
      author: data.author,
      voice: data.voice,
    });
    // Add your API upload logic here
  };

  const removeFile = (field: 'pdf' | 'coverImage') => {
    // Create an empty DataTransfer object to clear the FileList
    const dt = new DataTransfer();
    setValue(field, dt.files, { shouldValidate: true });
  };

  return (
    <div className="min-h-screen  py-12 px-4 sm:px-6 lg:px-8 font-sans rounded-2xl text-[#4A443A]">
      <div className="max-w-3xl mx-auto">
        

        <form 
          onSubmit={handleSubmit(onSubmit)} 
          className=" rounded-xl p-8  space-y-8"
        >
          {/* 1. PDF Upload */}
          <div className="space-y-2">
            <label className={`block text-sm font-medium text-[#4A443A] ${errors.pdf&&'text-red-700'}`}>Book PDF File</label>
            {!pdfFiles?.[0] ? (
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[#C5BCAE] rounded-lg cursor-pointer bg-[#ffffff]  transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-6 h-6 mb-2 text-[#7A7469]" />
                  <p className="text-sm text-[#4A443A] font-medium">Click to upload PDF</p>
                  <p className="text-xs text-[#90887D]">PDF file (max 50MB)</p>
                </div>
                <input type="file" accept=".pdf,.docx,.doc" className="hidden" {...register('pdf')} />
              </label>
            ) : (
              <div className="flex items-center justify-between p-4 bg-[#ffffff] border border-[#C5BCAE] rounded-lg">
                <span className="text-sm font-medium truncate">{pdfFiles[0].name}</span>
                <button type="button" onClick={() => removeFile('pdf')} className="text-[#90887D] hover:text-[#4A443A]">
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
            {errors.pdf && <p className="text-red-700 text-xs mt-1">{errors.pdf.message as string}</p>}
          </div>

          {/* 2. Cover Image Upload */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-[#4A443A]">Cover Image (Optional)</label>
            {!coverFiles?.[0] ? (
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[#C5BCAE] rounded-lg cursor-pointer bg-[#ffffff]  transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <ImageIcon className="w-6 h-6 mb-2 text-[#7A7469]" />
                  <p className="text-sm text-[#4A443A] font-medium">Click to upload cover image</p>
                  <p className="text-xs text-[#90887D]">Leave empty to auto-generate from PDF</p>
                </div>
                <input type="file" accept="image/*" className="hidden" {...register('coverImage')} />
              </label>
            ) : (
              <div className="flex items-center justify-between p-4 bg-[#ffffff] border border-[#C5BCAE] rounded-lg">
                <span className="text-sm font-medium truncate">{coverFiles[0].name}</span>
                <button type="button" onClick={() => removeFile('coverImage')} className="text-[#90887D] hover:text-[#4A443A]">
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* 3. Title Input */}
          
          <div className="space-y-2">
            <label htmlFor="title" className={`block text-sm font-medium text-[#4A443A] ${errors.title&&'text-red-700'}`}>Title</label>
            <input
              id="title"
              type="text"
              placeholder="ex: Rich Dad Poor Dad"
              className="w-full px-4 py-3 bg-[#ffffff] border border-transparent rounded-lg focus:ring-2 focus:ring-[#8C7A6B] focus:border-transparent outline-none transition-all placeholder:text-[#ACA497]"
              {...register('title')}
            />
            {errors.title && <p className="text-red-700 text-xs mt-1">{errors.title.message}</p>}
          </div>

          {/* 4. Author Input */}
          <div className="space-y-2">
            <label htmlFor="author" className={`block text-sm font-medium text-[#4A443A] ${errors.author&&'text-red-700'}`}>Author Name</label>
            <input
              id="author"
              type="text"
              placeholder="ex: Robert Kiyosaki"
              className="w-full px-4 py-3 bg-[#ffffff] border border-transparent rounded-lg focus:ring-2 focus:ring-[#8C7A6B] focus:border-transparent outline-none transition-all placeholder:text-[#ACA497]"
              {...register('author')}
            />
            {errors.author && <p className="text-red-700 text-xs mt-1">{errors.author.message}</p>}
          </div>

          {/* 5. Voice Selector */}
          <div className="space-y-4">
            <label className={`block text-sm font-medium text-[#4A443A] ${errors.voice&&'text-red-700'}`}>Choose Assistant Voice</label>
            
            <div className="space-y-4">
              {/* Male Voices */}
              <div>
                <h4 className="text-xs text-[#90887D] mb-2 uppercase tracking-wider">Male Voices</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {VOICES.male.map((v) => (
                    <label key={v.id} className="cursor-pointer relative">
                      <input type="radio" value={v.id} className="peer sr-only" {...register('voice')} />
                      <div className="h-full p-4 bg-[#ffffff] rounded-lg border border-transparent peer-checked:border-[#6C5B4E] peer-checked:bg-[#E3DCDB] hover:bg-[#EAE6DF] transition-all">
                        <div className="flex items-center space-x-2 mb-1">
                          <div className={`w-3 h-3 rounded-full border ${watch('voice') === v.id ? 'border-4 border-[#6C5B4E]' : 'border-[#90887D]'} bg-transparent`}></div>
                          <span className="font-semibold text-sm">{v.name}</span>
                        </div>
                        <p className="text-xs text-[#7A7469] mt-2 leading-relaxed">{v.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Female Voices */}
              <div>
                <h4 className="text-xs text-[#90887D] mb-2 uppercase tracking-wider">Female Voices</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {VOICES.female.map((v) => (
                    <label key={v.id} className="cursor-pointer relative">
                      <input type="radio" value={v.id} className="peer sr-only" {...register('voice')} />
                      <div className="h-full p-4 bg-[#ffffff] rounded-lg border border-transparent peer-checked:border-[#6C5B4E] peer-checked:bg-[#E3DCDB] hover:bg-[#EAE6DF] transition-all">
                        <div className="flex items-center space-x-2 mb-1">
                          {/* Custom Radio Button UI handled via peer-checked in global CSS or inline logic - simulating here with a trick */}
                          <div className={`w-3 h-3 rounded-full border ${watch('voice') === v.id ? 'border-4 border-[#6C5B4E]' : 'border-[#90887D]'} bg-transparent`}></div>
                          <span className="font-semibold text-sm">{v.name}</span>
                        </div>
                        <p className="text-xs text-[#7A7469] mt-2 leading-relaxed">{v.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            {errors.voice && <p className="text-red-700 text-xs mt-1">{errors.voice.message}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-4 bg-[#6A5043] hover:bg-[#533D31] text-[#FDFBF7] font-medium rounded-lg transition-colors focus:ring-4 focus:ring-[#6A5043]/30 disabled:opacity-70"
          >
            {isSubmitting ? 'Processing...' : 'Begin Synthesis'}
          </button>
        </form>
      </div>
    </div>
  );
}