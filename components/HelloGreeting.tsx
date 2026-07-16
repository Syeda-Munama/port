// "use client";

// import { useEffect, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";

// const greetings = ["Hello", "Salam", "Hola", "Bonjour"];

// export default function HelloGreeting() {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
//       return;
//     }

//     const id = setInterval(() => {
//       setIndex((prev) => (prev + 1) % greetings.length);
//     }, 1800);

//     return () => clearInterval(id);
//   }, []);

//   return (
//     <div
//       className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
//       aria-hidden="true"
//     >
//       <span className="absolute left-[10%] top-[18%] h-24 w-24 animate-float rounded-full bg-accent/10 blur-xl" />
//       <span className="absolute right-[14%] top-[32%] h-16 w-16 animate-float rounded-full bg-accent/10 blur-lg [animation-delay:1s]" />
//       <span className="absolute bottom-[16%] left-[22%] h-20 w-20 animate-float rounded-full bg-accent/10 blur-lg [animation-delay:2s]" />
//       <span className="absolute bottom-[24%] right-[18%] h-14 w-14 animate-float rounded-full bg-accent/10 blur-md [animation-delay:0.5s]" />

//       <AnimatePresence mode="wait">
//         <motion.span
//           key={greetings[index]}
//           initial={{
//             y: 70,
//             opacity: 0,
//           }}
//           animate={{
//             y: 0,
//             opacity: 1,
//           }}
//           exit={{
//             y: -70,
//             opacity: 0,
//           }}
//           transition={{
//             duration: 0.65,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//           className="select-none whitespace-nowrap font-bubbly text-[16vw] font-semibold leading-none text-accent/10 md:text-[11vw] font-bubbly"
//         >
//           {greetings[index]}
//         </motion.span>
//       </AnimatePresence>
//     </div>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const greetings = ["Hello", "Salam", "Hola", "Bonjour"];

export default function HelloGreeting() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % greetings.length);
    }, 1800);

    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <span className="absolute left-[10%] top-[18%] h-24 w-24 rounded-full bg-accent/10 blur-xl animate-float" />

      <span className="absolute right-[12%] top-[30%] h-20 w-20 rounded-full bg-accent/10 blur-lg animate-float" />

      <span className="absolute bottom-[18%] left-[18%] h-16 w-16 rounded-full bg-accent/10 blur-lg animate-float" />
      <span className="absolute bottom-[18%] right-[18%] h-12 w-12 rounded-full bg-accent/20 blur-lg animate-float" />

      <AnimatePresence mode="wait">
        <motion.span
          key={greetings[index]}
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -120, opacity: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
  //         className="
  //          hidden sm:block
  //   absolute
  //   left-0
  //   top-[20%]
  //   -translate-x-1/2
  //   select-none
  //   whitespace-nowrap
  //   font-bubbly
  //   text-[4rem]
  //   leading-none
  //   text-accent/20
  //   rotate-[-6deg]

  //   md:left-[55%]
  //   md:top-[25%]
  //   md:translate-x-0
  //   md:text-[6rem]
  // "
      className="
  absolute
  left-[5%]
  top-[15%]
  -translate-x-1/2
  select-none
  whitespace-nowrap
  font-bubbly
  text-5xl
  leading-none
  text-accent/15
  rotate-[-6deg]

  sm:top-8
  sm:text-6xl

  md:left-[55%]
  md:top-[25%]
  md:translate-x-0
  md:text-7xl
"
        >
          {greetings[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
