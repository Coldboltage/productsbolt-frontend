import Link from "next/link";
import Image from "next/image";
import { FaHome } from "react-icons/fa";
import { IoMail } from "react-icons/io5";

const Nav = () => {
  return (
    <nav className={`grid grid-cols-[1fr_auto] items-center p-5 md:px-8 gap-2`}>
      <div className="mr-6">
        <div className={`flex gap-2 md:gap-5 items-center`}>
          <Link className="pr-3 border-line" href="/">
            <FaHome className="h-5 w-auto md:h-5" size={28} />{" "}
          </Link>
          <Link
            className="border-line px-2 py-3 -my-3"
            href="/magic-the-gathering"
          >
            <div className="flex flex-col gap-2 items-center ">
              <Image
                className="h-4 w-auto md:h-5"
                src="/mtg.png"
                alt="Magic the Gathering clickable logo"
                width={32}
                height={32}
              />
              {/* <span className="hidden md:block md:text-xs">
              Magic the Gathering
            </span> */}
            </div>
          </Link>
          <Link className="border-line px-2 py-3 -my-3" href="/riftbound">
            <div className="flex flex-col gap-2 items-center">
              <Image
                className="h-4 w-auto md:h-5"
                src="/riftlogo.png"
                alt="Riftbound clickable logo"
                width={64}
                height={64}
              />
              {/* <span className="hidden md:block md:text-xs">Riftbound</span> */}
            </div>
          </Link>
          <Link className="border-line px-2 py-3 -my-3" href="/pokemon">
            <div className="flex flex-col gap-2 items-center">
              <Image
                className="h-4 w-auto md:h-5"
                src="/pokemon.png"
                alt="Pokemon clickable logo"
                width={64}
                height={64}
              />
              {/* <span className="hidden md:block md:text-xs">Pokemon</span> */}
            </div>
          </Link>

          <Link className="border-line px-2 py-3 -my-3" href="/one-piece">
            <div className="flex flex-col gap-2 items-center">
              <Image
                className="h-4 w-auto md:h-5"
                src="/one-piece.png"
                alt="Pokemon clickable logo"
                width={64}
                height={64}
              />
              {/* <span className="hidden md:block md:text-xs">Pokemon</span> */}
            </div>
          </Link>
        </div>
      </div>

      <div>
        <Link href="/contact">
          <IoMail className="h-5 w-auto md:h-5" size={28} />{" "}
        </Link>
      </div>
    </nav>
  );
};

export default Nav;
