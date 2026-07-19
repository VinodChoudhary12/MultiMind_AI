// function App() {
//   return (
//     <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
//       <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
//         <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-sm font-medium text-emerald-300">
//           Tailwind CSS is working
//         </span>

//         <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
//           Self-Consistency Answer Engine
//         </h1>

//         <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
//           This screen is styled entirely with Tailwind utility classes.
//         </p>

//         <div className="grid w-full gap-4 sm:grid-cols-3">
//           {["Generate", "Compare", "Synthesize"].map((step) => (
//             <div
//               key={step}
//               className="rounded-lg border border-white/10 bg-white/5 p-5 text-sm font-semibold text-slate-100 shadow-xl shadow-black/20"
//             >
//               {step}
//             </div>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }

// export default App;
import HomePage from "@/pages/HomePage";

export default function App() {
  return <HomePage />;
}
