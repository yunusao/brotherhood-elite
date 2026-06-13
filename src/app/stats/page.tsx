export default function StatsPage() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-4xl font-extrabold tracking-tight">
        Statistics
      </h1>

      <p className="mt-4 text-lg text-[#BDBDBD]">
        Coming soon...
      </p>
    </div>
  );
}


// "use client";

// import { useState } from "react";
// import statsData from "@/lib/stats.json";

// type Player = {
//   num: number;
//   name: string;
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

// type Team = {
//   id: string;
//   name: string;
//   grade: string;
//   league: string;
//   wins: number;
//   losses: number;
//   players: Player[];
// };

// type SortKey = "pts" | "rbd" | "ast" | "stl" | "blk" | "fg" | "p3" | "ft" | "tov" | "gp" | "name";

// const SORT_KEYS: { key: SortKey; label: string }[] = [
//   { key: "pts", label: "Points" },
//   { key: "rbd", label: "Rebounds" },
//   { key: "ast", label: "Assists" },
//   { key: "stl", label: "Steals" },
//   { key: "blk", label: "Blocks" },
// ];

// const COLUMNS = [
//   { key: "name", label: "Player",  align: "left"  },
//   { key: "gp",   label: "GP",     align: "right" },
//   { key: "fg",   label: "FG%",    align: "right" },
//   { key: "p3",   label: "3P%",    align: "right" },
//   { key: "ft",   label: "FT%",    align: "right" },
//   { key: "rbd",  label: "RBD",    align: "right" },
//   { key: "ast",  label: "AST",    align: "right" },
//   { key: "stl",  label: "STL",    align: "right" },
//   { key: "blk",  label: "BLK",    align: "right" },
//   { key: "tov",  label: "TOV",    align: "right" },
//   { key: "pts",  label: "PTS",    align: "right" },
// ];

// function getLeader(players: Player[], key: keyof Player): number {
//   return Math.max(...players.map((p) => Number(p[key]) || 0));
// }

// function firstName(name: string) { return name.split(" ")[0]; }
// function lastName(name: string)  { return name.split(" ").slice(-1)[0]; }

// function TeamStats({ team }: { team: Team }) {
//   const [sortKey, setSortKey] = useState<SortKey>("pts");
//   const [search, setSearch]   = useState("");

//   const maxPts = getLeader(team.players, "pts");
//   const maxRbd = getLeader(team.players, "rbd");
//   const maxAst = getLeader(team.players, "ast");
//   const maxStl = getLeader(team.players, "stl");
//   const maxBlk = getLeader(team.players, "blk");

//   const ptsLeader = team.players.find((p) => p.pts === maxPts);
//   const rbdLeader = team.players.find((p) => p.rbd === maxRbd);
//   const astLeader = team.players.find((p) => p.ast === maxAst);

//   const filtered = team.players
//     .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
//     .sort((a, b) =>
//       sortKey === "name"
//         ? a.name.localeCompare(b.name)
//         : (Number(b[sortKey]) || 0) - (Number(a[sortKey]) || 0)
//     );

//   function cellClass(p: Player, key: keyof Player, max: number) {
//     return p[key] === max && max > 0 ? "text-[#47A614] font-bold" : "text-white font-semibold";
//   }

//   return (
//     <div className="mb-16">
//       {/* Header */}
//       <div className="mb-6">
//         <p className="text-xs font-semibold tracking-widest text-[#47A614] uppercase mb-1">
//           {team.league} · {team.grade}
//         </p>
//         <h2 className="text-2xl font-extrabold tracking-tight text-white">{team.name}</h2>
//         <p className="text-sm text-[#BDBDBD] mt-1">S/S 2026 · {team.players.length} players</p>
//       </div>

//       {/* Leader cards */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
//         <div className="card p-4">
//           <p className="text-[10px] font-semibold tracking-widest text-[#BDBDBD] uppercase mb-1">Record</p>
//           <p className="text-2xl font-extrabold text-white">
//             <span className="text-[#47A614]">{team.wins}</span>–{team.losses}
//           </p>
//           <p className="text-xs text-[#BDBDBD] mt-0.5">Season</p>
//         </div>
//         <div className="card p-4">
//           <p className="text-[10px] font-semibold tracking-widest text-[#BDBDBD] uppercase mb-1">Points Leader</p>
//           <p className="text-base font-bold text-white leading-tight">
//             {ptsLeader ? `${firstName(ptsLeader.name)} ${lastName(ptsLeader.name)}` : "—"}
//           </p>
//           <p className="text-xs text-[#47A614] font-semibold mt-0.5">{maxPts.toFixed(1)} PPG</p>
//         </div>
//         <div className="card p-4">
//           <p className="text-[10px] font-semibold tracking-widest text-[#BDBDBD] uppercase mb-1">Rebound Leader</p>
//           <p className="text-base font-bold text-white leading-tight">
//             {rbdLeader ? `${firstName(rbdLeader.name)} ${lastName(rbdLeader.name)}` : "—"}
//           </p>
//           <p className="text-xs text-[#47A614] font-semibold mt-0.5">{maxRbd.toFixed(1)} RPG</p>
//         </div>
//         <div className="card p-4">
//           <p className="text-[10px] font-semibold tracking-widest text-[#BDBDBD] uppercase mb-1">Assist Leader</p>
//           <p className="text-base font-bold text-white leading-tight">
//             {astLeader ? `${firstName(astLeader.name)} ${lastName(astLeader.name)}` : "—"}
//           </p>
//           <p className="text-xs text-[#47A614] font-semibold mt-0.5">{maxAst.toFixed(1)} APG</p>
//         </div>
//       </div>

//       {/* Controls */}
//       <div className="flex flex-wrap gap-2 mb-4 items-center">
//         <div className="relative flex-1 min-w-[180px]">
//           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#BDBDBD] text-sm pointer-events-none">🔍</span>
//           <input
//             type="text"
//             placeholder="Search player..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full bg-[#121212] border border-[#2A2A2A] rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder-[#BDBDBD] outline-none focus:border-[#47A614] transition"
//           />
//         </div>
//         <div className="flex gap-2 flex-wrap">
//           {SORT_KEYS.map((s) => (
//             <button
//               key={s.key}
//               onClick={() => setSortKey(s.key)}
//               className={`px-3 py-2 rounded-xl text-xs font-semibold border transition ${
//                 sortKey === s.key
//                   ? "border-[#47A614] text-[#47A614] bg-[#47A614]/10"
//                   : "border-[#2A2A2A] text-[#BDBDBD] bg-[#121212] hover:border-white/30"
//               }`}
//             >
//               {s.label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto rounded-2xl border border-[#2A2A2A]">
//         <table className="w-full text-sm bg-[#121212] border-collapse">
//           <thead>
//             <tr className="border-b border-[#2A2A2A]">
//               {COLUMNS.map((col) => (
//                 <th
//                   key={col.key}
//                   onClick={() => setSortKey(col.key as SortKey)}
//                   className={`px-3 py-3 text-[10px] font-semibold tracking-widest uppercase cursor-pointer select-none whitespace-nowrap transition
//                     ${sortKey === col.key ? "text-[#47A614]" : "text-[#BDBDBD] hover:text-white"}
//                     ${col.align === "left" ? "text-left" : "text-right"}`}
//                 >
//                   {col.label}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {filtered.length === 0 ? (
//               <tr>
//                 <td colSpan={11} className="text-center text-[#BDBDBD] py-8 text-sm">
//                   No players found
//                 </td>
//               </tr>
//             ) : (
//               filtered.map((p) => (
//                 <tr key={p.name} className="border-b border-[#1a1a1a] last:border-0 hover:bg-[#181818] transition">
//                   <td className="px-3 py-3 text-left whitespace-nowrap">
//                     <span className="text-[#BDBDBD] text-xs w-5 inline-block">{p.num}</span>
//                     <span className="font-semibold text-white ml-1">{p.name}</span>
//                   </td>
//                   <td className="px-3 py-3 text-right text-[#BDBDBD]">{p.gp}</td>
//                   <td className="px-3 py-3 text-right text-[#BDBDBD]">{p.fg > 0 ? p.fg.toFixed(1) : "—"}</td>
//                   <td className="px-3 py-3 text-right text-[#BDBDBD]">{p.p3 > 0 ? p.p3.toFixed(1) : "—"}</td>
//                   <td className="px-3 py-3 text-right text-[#BDBDBD]">{p.ft > 0 ? p.ft.toFixed(1) : "—"}</td>
//                   <td className={`px-3 py-3 text-right ${cellClass(p, "rbd", maxRbd)}`}>{p.rbd.toFixed(1)}</td>
//                   <td className={`px-3 py-3 text-right ${cellClass(p, "ast", maxAst)}`}>{p.ast.toFixed(1)}</td>
//                   <td className={`px-3 py-3 text-right ${cellClass(p, "stl", maxStl)}`}>{p.stl.toFixed(1)}</td>
//                   <td className={`px-3 py-3 text-right ${cellClass(p, "blk", maxBlk)}`}>{p.blk.toFixed(1)}</td>
//                   <td className="px-3 py-3 text-right text-[#BDBDBD]">{p.tov.toFixed(1)}</td>
//                   <td className={`px-3 py-3 text-right ${cellClass(p, "pts", maxPts)}`}>{p.pts.toFixed(1)}</td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       <p className="text-xs text-[#BDBDBD] mt-3">
//         <span className="text-[#47A614] font-semibold">Green</span> = team leader in that category · Stats via{" "}
//         <a href="https://stats.northpolehoops.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-white transition">
//           North Pole Hoops
//         </a>
//       </p>
//     </div>
//   );
// }

// export default function StatsPage() {
//   const [activeTeam, setActiveTeam] = useState<string>("g11");
//   const teams = statsData.teams as Team[];
//   const team  = teams.find((t) => t.id === activeTeam)!;

//   return (
//     <div className="container-page py-24">
//       <div className="mb-10 text-center">
//         <p className="text-xs font-semibold tracking-widest text-[#47A614] uppercase mb-2">
//           NPH Showcase League · S/S 2026
//         </p>
//         <h1 className="text-4xl font-extrabold tracking-tight text-white">Statistics</h1>
//         <p className="mt-3 text-[#BDBDBD] text-lg max-w-xl mx-auto">
//           Season averages for all three Brotherhood Elite teams.
//         </p>
//       </div>

//       <div className="flex gap-2 flex-wrap justify-center mb-12">
//         {teams.map((t) => (
//           <button
//             key={t.id}
//             onClick={() => setActiveTeam(t.id)}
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

//       <TeamStats key={team.id} team={team} />
//     </div>
//   );
// }