"use client";

export default function RostersPage() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-4xl font-extrabold tracking-tight">
        Rosters
      </h1>

      <p className="mt-4 text-lg text-[#BDBDBD]">
        Coming soon...
      </p>
    </div>
  );
}

// import { useState, useEffect } from "react";
// import Image from "next/image";
// import { X } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import rosterData from "@/lib/roster.json";
// import statsData from "@/lib/stats.json";

// type Player = {
//   num: number;
//   name: string;
//   position: string;
//   height: string;
//   classOf: string;
//   bio?: string;
// };

// type Team = {
//   id: string;
//   name: string;
//   grade: string;
//   league: string;
//   players: Player[];
// };

// type PlayerStats = {
//   gp: number;
//   fg: number;
//   p3: number;
//   ft: number;
//   rbd: number;
//   ast: number;
//   stl: number;
//   blk: number;
//   tov: number;
//   pts: number;
// };

// function getInitials(name: string) {
//   return name.split(" ").map((n) => n[0]).slice(0, 2).join("");
// }

// function slugify(name: string) {
//   return name.toLowerCase().replace(/[^a-z0-9]/g, "-");
// }

// function findStats(teamId: string, playerName: string): PlayerStats | null {
//   const team = (statsData.teams as any[]).find((t) => t.id === teamId);
//   if (!team) return null;
//   const player = team.players.find((p: any) =>
//     p.name.toLowerCase() === playerName.toLowerCase()
//   );
//   return player ?? null;
// }

// function StatBox({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="bg-[#0e0e0e] rounded-xl p-3 text-center">
//       <p className="text-[10px] text-[#BDBDBD] uppercase tracking-widest font-semibold mb-1">{label}</p>
//       <p className="text-white text-lg font-extrabold">{value}</p>
//     </div>
//   );
// }

// function PlayerModal({
//   player,
//   teamId,
//   teamName,
//   onClose,
// }: {
//   player: Player;
//   teamId: string;
//   teamName: string;
//   onClose: () => void;
// }) {
//   const stats = findStats(teamId, player.name);
//   const [imgError, setImgError] = useState(false);
//   const imagePath = `/players/${slugify(player.name)}.jpg`;

//   // Close on Escape
//   useEffect(() => {
//     const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
//     window.addEventListener("keydown", handler);
//     return () => window.removeEventListener("keydown", handler);
//   }, [onClose]);

//   // Lock scroll
//   useEffect(() => {
//     document.body.style.overflow = "hidden";
//     return () => { document.body.style.overflow = ""; };
//   }, []);

//   return (
//     <motion.div
//       className="fixed inset-0 z-[999] flex items-center justify-center p-4"
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.18 }}
//     >
//       {/* Backdrop */}
//       <motion.div
//         className="absolute inset-0 bg-black/70 backdrop-blur-sm"
//         onClick={onClose}
//       />

//       {/* Modal */}
//       <motion.div
//         className="relative z-10 w-full max-w-lg bg-[#121212] border border-[#2A2A2A] rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
//         initial={{ scale: 0.95, opacity: 0, y: 16 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.95, opacity: 0, y: 16 }}
//         transition={{ type: "spring", stiffness: 300, damping: 28 }}
//       >
//         {/* Photo header */}
//         <div className="relative w-full h-64 bg-[#0e0e0e] flex items-center justify-center overflow-hidden">
//           {!imgError ? (
//             <Image
//               src={imagePath}
//               alt={player.name}
//               fill
//               className="object-cover object-top"
//               onError={() => setImgError(true)}
//             />
//           ) : (
//             <div className="flex flex-col items-center justify-center gap-2">
//               <span className="text-6xl font-extrabold text-[#2A2A2A]">{getInitials(player.name)}</span>
//               <span className="text-8xl font-extrabold text-[#1a1a1a]">#{player.num}</span>
//             </div>
//           )}

//           {/* Gradient overlay */}
//           <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />

//           {/* Close button */}
//           <button
//             onClick={onClose}
//             className="absolute top-3 right-3 inline-flex items-center justify-center rounded-xl border border-[#2A2A2A] bg-[#121212]/80 p-2 text-white hover:border-white/40 transition"
//             aria-label="Close"
//           >
//             <X size={18} />
//           </button>

//           {/* Number badge */}
//           <div className="absolute top-3 left-3 bg-[#47A614] text-black text-xs font-extrabold rounded-lg px-2 py-1 leading-none">
//             #{player.num}
//           </div>

//           {/* Name overlay */}
//           <div className="absolute bottom-4 left-4">
//             <p className="text-white text-2xl font-extrabold leading-tight">{player.name}</p>
//             <p className="text-[#47A614] text-sm font-semibold">{player.position} · {teamName}</p>
//           </div>
//         </div>

//         {/* Body */}
//         <div className="p-5 flex flex-col gap-5">
//           {/* Info grid */}
//           <div className="grid grid-cols-4 gap-3">
//             <StatBox label="Position" value={player.position} />
//             <StatBox label="Height"   value={player.height} />
//             <StatBox label="Class"    value={player.classOf} />
//             <StatBox label="Jersey"   value={`#${player.num}`} />
//           </div>

//           {/* Bio */}
//           {player.bio ? (
//             <div>
//               <p className="text-xs font-semibold tracking-widest text-[#BDBDBD] uppercase mb-2">About</p>
//               <p className="text-sm text-[#BDBDBD] leading-relaxed">{player.bio}</p>
//             </div>
//           ) : (
//             <div className="bg-[#0e0e0e] rounded-xl p-4 text-center">
//               <p className="text-xs text-[#BDBDBD]">Bio coming soon</p>
//             </div>
//           )}

//           {/* Stats */}
//           {stats ? (
//             <div>
//               <p className="text-xs font-semibold tracking-widest text-[#BDBDBD] uppercase mb-3">
//                 Season Averages · S/S 2026
//               </p>
//               <div className="grid grid-cols-4 gap-2">
//                 <div className="bg-[#0e0e0e] rounded-xl p-3 text-center col-span-2">
//                   <p className="text-[10px] text-[#BDBDBD] uppercase tracking-widest font-semibold mb-1">Points</p>
//                   <p className="text-[#47A614] text-3xl font-extrabold">{stats.pts.toFixed(1)}</p>
//                 </div>
//                 <div className="bg-[#0e0e0e] rounded-xl p-3 text-center col-span-2">
//                   <p className="text-[10px] text-[#BDBDBD] uppercase tracking-widest font-semibold mb-1">Rebounds</p>
//                   <p className="text-[#47A614] text-3xl font-extrabold">{stats.rbd.toFixed(1)}</p>
//                 </div>
//                 <div className="bg-[#0e0e0e] rounded-xl p-3 text-center">
//                   <p className="text-[10px] text-[#BDBDBD] uppercase tracking-widest font-semibold mb-1">AST</p>
//                   <p className="text-white text-xl font-extrabold">{stats.ast.toFixed(1)}</p>
//                 </div>
//                 <div className="bg-[#0e0e0e] rounded-xl p-3 text-center">
//                   <p className="text-[10px] text-[#BDBDBD] uppercase tracking-widest font-semibold mb-1">STL</p>
//                   <p className="text-white text-xl font-extrabold">{stats.stl.toFixed(1)}</p>
//                 </div>
//                 <div className="bg-[#0e0e0e] rounded-xl p-3 text-center">
//                   <p className="text-[10px] text-[#BDBDBD] uppercase tracking-widest font-semibold mb-1">BLK</p>
//                   <p className="text-white text-xl font-extrabold">{stats.blk.toFixed(1)}</p>
//                 </div>
//                 <div className="bg-[#0e0e0e] rounded-xl p-3 text-center">
//                   <p className="text-[10px] text-[#BDBDBD] uppercase tracking-widest font-semibold mb-1">GP</p>
//                   <p className="text-white text-xl font-extrabold">{stats.gp}</p>
//                 </div>
//                 <div className="bg-[#0e0e0e] rounded-xl p-3 text-center">
//                   <p className="text-[10px] text-[#BDBDBD] uppercase tracking-widest font-semibold mb-1">FG%</p>
//                   <p className="text-white text-xl font-extrabold">{stats.fg > 0 ? stats.fg.toFixed(1) : "—"}</p>
//                 </div>
//                 <div className="bg-[#0e0e0e] rounded-xl p-3 text-center">
//                   <p className="text-[10px] text-[#BDBDBD] uppercase tracking-widest font-semibold mb-1">3P%</p>
//                   <p className="text-white text-xl font-extrabold">{stats.p3 > 0 ? stats.p3.toFixed(1) : "—"}</p>
//                 </div>
//                 <div className="bg-[#0e0e0e] rounded-xl p-3 text-center">
//                   <p className="text-[10px] text-[#BDBDBD] uppercase tracking-widest font-semibold mb-1">FT%</p>
//                   <p className="text-white text-xl font-extrabold">{stats.ft > 0 ? stats.ft.toFixed(1) : "—"}</p>
//                 </div>
//                 <div className="bg-[#0e0e0e] rounded-xl p-3 text-center">
//                   <p className="text-[10px] text-[#BDBDBD] uppercase tracking-widest font-semibold mb-1">TOV</p>
//                   <p className="text-white text-xl font-extrabold">{stats.tov.toFixed(1)}</p>
//                 </div>
//               </div>
//             </div>
//           ) : (
//             <div className="bg-[#0e0e0e] rounded-xl p-4 text-center">
//               <p className="text-xs text-[#BDBDBD]">No stats available</p>
//             </div>
//           )}
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// }

// function PlayerCard({
//   player,
//   onClick,
// }: {
//   player: Player;
//   onClick: () => void;
// }) {
//   const [imgError, setImgError] = useState(false);
//   const imagePath = `/players/${slugify(player.name)}.jpg`;

//   return (
//     <button
//       onClick={onClick}
//       className="card flex flex-col overflow-hidden group hover:border-[#47A614]/40 transition-colors duration-200 text-left w-full cursor-pointer"
//     >
//       {/* Photo */}
//       <div className="relative w-full aspect-[3/4] bg-[#0e0e0e] flex items-center justify-center overflow-hidden">
//         {!imgError ? (
//           <Image
//             src={imagePath}
//             alt={player.name}
//             fill
//             className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
//             onError={() => setImgError(true)}
//           />
//         ) : (
//           <div className="flex flex-col items-center justify-center w-full h-full gap-2">
//             <span className="text-4xl font-extrabold text-[#2A2A2A]">{getInitials(player.name)}</span>
//             <span className="text-6xl font-extrabold text-[#1a1a1a]">#{player.num}</span>
//           </div>
//         )}
//         <div className="absolute top-3 left-3 bg-[#47A614] text-black text-xs font-extrabold rounded-lg px-2 py-1 leading-none">
//           #{player.num}
//         </div>
//         <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-center pb-4">
//           <span className="text-white text-xs font-semibold tracking-widest uppercase">View Profile</span>
//         </div>
//       </div>

//       {/* Info */}
//       <div className="p-4 flex flex-col gap-3">
//         <div>
//           <p className="text-white font-extrabold text-base leading-tight">{player.name}</p>
//           <p className="text-[#47A614] text-xs font-semibold mt-0.5">{player.position}</p>
//         </div>
//         <div className="grid grid-cols-2 gap-2">
//           <div className="bg-[#0e0e0e] rounded-xl p-2 text-center">
//             <p className="text-[10px] text-[#BDBDBD] uppercase tracking-widest font-semibold">Height</p>
//             <p className="text-white text-sm font-bold mt-0.5">{player.height}</p>
//           </div>
//           <div className="bg-[#0e0e0e] rounded-xl p-2 text-center">
//             <p className="text-[10px] text-[#BDBDBD] uppercase tracking-widest font-semibold">Class</p>
//             <p className="text-white text-sm font-bold mt-0.5">{player.classOf}</p>
//           </div>
//         </div>
//       </div>
//     </button>
//   );
// }

// export default function RosterPage() {
//   const [activeTeam, setActiveTeam] = useState<string>("g11");
//   const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
//   const teams = rosterData.teams as Team[];
//   const team  = teams.find((t) => t.id === activeTeam)!;

//   return (
//     <div className="container-page py-24">
//       {/* Page header */}
//       <div className="mb-10 text-center">
//         <p className="text-xs font-semibold tracking-widest text-[#47A614] uppercase mb-2">S/S 2026</p>
//         <h1 className="text-4xl font-extrabold tracking-tight text-white">Rosters</h1>
//         <p className="mt-3 text-[#BDBDBD] text-lg max-w-xl mx-auto">
//           Meet the players representing Brotherhood Elite this season.
//         </p>
//       </div>

//       {/* Team tabs */}
//       <div className="flex gap-2 flex-wrap justify-center mb-12">
//         {teams.map((t) => (
//           <button
//             key={t.id}
//             onClick={() => { setActiveTeam(t.id); setSelectedPlayer(null); }}
//             className={`px-5 py-3 rounded-xl text-sm font-semibold border transition ${
//               activeTeam === t.id
//                 ? "bg-[#47A614] border-[#47A614] text-black"
//                 : "bg-transparent border-[#2A2A2A] text-[#BDBDBD] hover:border-white/40 hover:text-white"
//             }`}
//           >
//             {t.grade}
//           </button>
//         ))}
//       </div>

//       {/* Team label */}
//       <div className="mb-8">
//         <p className="text-xs font-semibold tracking-widest text-[#47A614] uppercase mb-1">
//           {team.league} · {team.grade}
//         </p>
//         <h2 className="text-2xl font-extrabold text-white">{team.name}</h2>
//         <p className="text-sm text-[#BDBDBD] mt-1">{team.players.length} players</p>
//       </div>

//       {/* Player grid */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
//         {team.players.map((player) => (
//           <PlayerCard
//             key={player.name}
//             player={player}
//             onClick={() => setSelectedPlayer(player)}
//           />
//         ))}
//       </div>

//       <p className="text-xs text-[#BDBDBD] mt-10 text-center">
//         To update roster info or add photos, edit{" "}
//         <code className="text-[#47A614]">src/lib/roster.json</code> and add images to{" "}
//         <code className="text-[#47A614]">public/players/</code>
//       </p>

//       {/* Modal */}
//       <AnimatePresence>
//         {selectedPlayer && (
//           <PlayerModal
//             player={selectedPlayer}
//             teamId={activeTeam}
//             teamName={team.name}
//             onClose={() => setSelectedPlayer(null)}
//           />
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }