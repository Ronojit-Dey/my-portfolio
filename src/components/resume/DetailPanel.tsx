// import { CANDIDATE, SKILLS, type ResumeItem, type ResumeSection, type Skill } from "@/lib/resumeData";

// function SkillChips({ skills, active }: { skills: Skill[]; active: Skill | null }) {
//   if (skills.length === 0) return null;
//   return (
//     <div className="mt-3 flex flex-wrap gap-2">
//       {skills.map((s) => (
//         <span
//           key={s}
//           className={`border-2 border-black px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider ${
//             active === s ? "bg-[#ff5c00] text-black" : "bg-black text-[#24fde8]"
//           }`}
//         >
//           {s}
//         </span>
//       ))}
//     </div>
//   );
// }

// function ItemCard({ item, index, activeSkill }: { item: ResumeItem; index: number; activeSkill: Skill | null }) {
//   const dark = index % 2 === 1;
//   return (
//     <article
//       className={`border-4 border-black p-4 shadow-[6px_6px_0_#000] md:p-5 ${
//         dark ? "bg-[#0a0a0a] text-white" : "bg-white text-black"
//       }`}
//     >
//       <div className="flex flex-wrap items-start justify-between gap-3">
//         <div className="min-w-0">
//           <div className="font-mono text-xs font-bold tracking-widest text-[#ff5c00]">{item.period}</div>
//           <h3 className="text-lg font-black uppercase leading-tight md:text-xl">
//             {item.title}
//             {item.org && (
//               <span className={`ml-2 font-mono text-xs font-bold ${dark ? "text-white/60" : "text-black/50"}`}>
//                 {item.org}
//               </span>
//             )}
//           </h3>
//         </div>
//         {item.metric && (
//           <span className="border-2 border-black bg-[#24fde8] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-black">
//             {item.metric}
//           </span>
//         )}
//       </div>

//       <ul
//         className={`mt-3 space-y-1.5 border-t-2 pt-3 font-mono text-[13px] leading-relaxed ${
//           dark ? "border-white/15" : "border-black/10"
//         }`}
//       >
//         {item.points.map((p, i) => (
//           <li key={i} className="flex gap-2">
//             <span className="text-[#ff5c00]">▸</span>
//             <span className="min-w-0 break-words">{p}</span>
//           </li>
//         ))}
//       </ul>

//       <SkillChips skills={item.skills} active={activeSkill} />
//     </article>
//   );
// }

// interface DetailPanelProps {
//   section: ResumeSection;
//   activeSkill: Skill | null;
//   filteredItems: ResumeItem[] | null;
//   onToggleSkill: (s: Skill) => void;
//   onClearSkill: () => void;
// }

// /**
//  * Right-hand panel. Purely presentational: all state lives in ResumeExplorer,
//  * so you can redesign this file freely.
//  */
// export default function DetailPanel({
//   section,
//   activeSkill,
//   filteredItems,
//   onToggleSkill,
//   onClearSkill,
// }: DetailPanelProps) {
//   const items = activeSkill ? filteredItems ?? [] : section.items;

//   return (
//     <>
//       {/* Candidate header + skill filter */}
//       <div className="border-b-4 border-black bg-white px-4 py-4 text-black md:px-6">
//         <div className="flex flex-wrap items-end justify-between gap-2">
//           <div className="min-w-0">
//             <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#ff5c00]">
//               {CANDIDATE.role}
//             </div>
//             <h1 className="text-3xl font-black uppercase leading-none tracking-tight md:text-5xl">
//               {CANDIDATE.name}
//             </h1>
//           </div>
//           <div className="text-right font-mono text-[11px] font-bold uppercase leading-relaxed">
//             <div>{CANDIDATE.location}</div>
//             <div className="text-black/60">{CANDIDATE.availability}</div>
//           </div>
//         </div>

//         <div className="mt-4 border-t-2 border-black pt-3">
//           <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-black/50">
//             SKILL FILTER — CLICK TO ISOLATE PROOF
//           </div>
//           <div className="flex flex-wrap gap-2">
//             {SKILLS.map((s) => {
//               const on = activeSkill === s;
//               return (
//                 <button
//                   key={s}
//                   type="button"
//                   onClick={() => onToggleSkill(s)}
//                   aria-pressed={on}
//                   className={`border-2 border-black px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0_#000] transition-transform hover:-translate-x-px hover:-translate-y-px active:translate-x-px active:translate-y-px active:shadow-none ${
//                     on ? "bg-[#ff5c00] text-black" : "bg-[#0a0a0a] text-white hover:bg-[#24fde8] hover:text-black"
//                   }`}
//                 >
//                   {s}
//                 </button>
//               );
//             })}
//             {activeSkill && (
//               <button
//                 type="button"
//                 onClick={onClearSkill}
//                 className="border-2 border-black bg-white px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-[3px_3px_0_#000]"
//               >
//                 ✕ CLEAR
//               </button>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Section strip */}
//       <div className="flex items-center justify-between gap-3 border-b-4 border-black bg-[#ff5c00] px-4 py-2 text-black md:px-6">
//         <span className="text-sm font-black uppercase tracking-wide md:text-base">
//           {activeSkill ? `FILTER // ${activeSkill}` : section.faceLabel}
//         </span>
//         <span className="font-mono text-[10px] font-bold uppercase tracking-widest md:text-[11px]">
//           {activeSkill ? `${items.length} MATCHES` : section.tagline}
//         </span>
//       </div>

//       {/* Item list */}
//       <div className="flex-1 bg-[#f9f9f9] p-3 md:p-5">
//         <div className="space-y-4">
//           {items.length > 0 ? (
//             items.map((it, i) => <ItemCard key={it.id} item={it} index={i} activeSkill={activeSkill} />)
//           ) : (
//             <div className="border-4 border-black bg-white p-6 text-center font-mono text-sm font-bold uppercase text-black shadow-[6px_6px_0_#000]">
//               NO PROOF FOUND FOR “{activeSkill}” — CLEAR THE FILTER
//             </div>
//           )}
//         </div>
//         <div className="mt-5 border-t-2 border-black/10 pt-3 font-mono text-[10px] uppercase tracking-widest text-black/40">
//           END OF FILE — {activeSkill ? "FILTERED VIEW" : section.faceLabel}
//         </div>
//       </div>
//     </>
//   );
// }