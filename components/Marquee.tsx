// import { techStack } from "@/lib/data";

// export default function Marquee() {
//   const items = [...techStack, ...techStack];

//   return (
//     <div className="overflow-hidden border-b border-line py-6">
//       <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
//         {items.map((item, i) => (
//           <span
//             key={`${item}-${i}`}
//             className="font-display text-lg text-muted/70 whitespace-nowrap"
//           >
//             {item} <span className="text-accent">◆</span>
//           </span>
//         ))}
//       </div>
//     </div>
//   );
// }
import { techStack } from "@/lib/data";

export default function Marquee() {
  return (
    <div className="overflow-hidden border-b border-line py-6">
      <div className="flex w-max animate-marquee">
        <div className="flex shrink-0 items-center gap-10 pr-10">
          {techStack.map((item, i) => (
            <span
              key={i}
              className="whitespace-nowrap font-display text-lg text-muted/70"
            >
              {item} <span className="text-accent">◆</span>
            </span>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-10 pr-10">
          {techStack.map((item, i) => (
            <span
              key={i}
              className="whitespace-nowrap font-display text-lg text-muted/70"
            >
              {item} <span className="text-accent">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}