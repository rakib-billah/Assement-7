// import Link from "next/link";
// import UserInfo from "./UserInfo";

// const Header = () => {
//   const date = new Date().toLocaleDateString("bn-BD", {
//     dateStyle: "full",
//   });

//   return (
//     <header className="w-full bg-[#F8FAF9]">
//       <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-3 py-3 sm:px-4">
//         {/* Logo & Brand */}
//         <Link href="/" className="flex min-w-0 items-center gap-2">
//           <div className="shrink-0 rounded-xl bg-[#05893E] p-2 ">
//             <span
//               className="width={40}
//               height={40}"
//             ></span>
//             🛒
//           </div>

//           <div className="min-w-0">
//             <h1 className="whitespace-nowrap text-base font-bold text-gray-800 sm:text-xl">
//               বাজার দর
//             </h1>
//             <span className="block truncate text-[9px] text-gray-600 sm:text-xs">
//               {date}
//             </span>
//           </div>
//           <UserInfo></UserInfo>
//         </Link>
//       </div>
//     </header>
//   );
// };

// export default Header;

import Link from "next/link";
import UserInfo from "./UserInfo";

const Header = () => {
  const date = new Date().toLocaleDateString("bn-BD", {
    dateStyle: "full",
  });

  return (
    <header className="w-full bg-[#F8FAF9]">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-3 py-3 sm:px-4">
        {/* Logo & Brand - Home Page Link */}
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <div className="shrink-0 rounded-xl bg-[#05893E] p-2">
            <span className="text-2xl">🛒</span>
          </div>

          <div className="min-w-0">
            <h1 className="whitespace-nowrap text-base font-bold text-gray-800 sm:text-xl">
              বাজার দর
            </h1>

            <span className="block truncate text-[9px] text-gray-600 sm:text-xs">
              {date}
            </span>
          </div>
        </Link>

        {/* UserInfo - Separate Button */}
        <div>
          <UserInfo />
        </div>
      </div>
    </header>
  );
};

export default Header;
