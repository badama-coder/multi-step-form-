import Link from "next/link";
import Image from "next/image";
import TechText from "@/src/components/animated/TechText";
import SplashCursor from "@/src/components/animated/SplashCursor";
import GlassSurface from "@/src/components/animated/GlassSurface";
import { Mainform } from "../components/register/Mainform";

const headline = "Every great story begins here.";

const Home = () => {
  return (
    <div className="isolate flex w-full h-screen flex-col mx-auto xl:px-100">
      <SplashCursor colors={["#9955ff", "#ce96ff", "#7b72ff"]} rainbow={false} quality="low" glow={0.35} intro={false} zIndex={-1} style={{ opacity: 0.8 }} />
      <header className="flex mx-4 lg:mx-12 items-center border-b border-[#cab0ef24] py-2 lg:py-4">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight text-white">
          <span className="grid text-[#211030] bg-[#c5a6ff] rounded-xl size-8 place-items-center">
            <Image src="/icon.svg" alt="" width={32} height={32} />
          </span>
          Astra
        </Link>
      </header>

      <main className="grid w-full h-full justify-center grid-cols-1 content-center gap-2 lg:grid-cols-2 items-center lg:gap-12 ">
        <section className="min-w-0 p-10">
          <h1 className="h-10 flex-wrap text-[#faf5ff] sm:h-56 md:h-64 lg:h-80 xl:h-96 2xl:h-112">
            <TechText
              align="left"
              intro="type"
              fontSize={88}
              sweep={false}
              labels={false}
              text={headline}
              fontWeight={500}
              introDuration={2.8}
              accentColor="#e6baff"
              letterSpacing={-0.045}
              fontFamily="Georgia, serif"
            />
          </h1>
          <p className="mx-[5%] mt-2 hidden max-w-80 text-[#cfc2df] lg:block">Create your Astra profile in three steps. Your progress is saved each time you select Continue.</p>
        </section>

        <div className="flex justify-center px-5 lg:pr-10">
          <GlassSurface width="544px" height="auto" contentClassName="h-auto! p-0! flex justify-center">
            <Mainform />
          </GlassSurface>
        </div>
      </main>

      <footer className=" mx-10 mb-5 h-8 lg:h-15">
        <GlassSurface width="100%" height="100%" className="my-2 lg:py-5 px-10 rounded-full">
          <div className="flex justify-between w-full">
            <div className="flex gap-2 items-center">
              <Image src="/icon.svg" alt="" width={15} height={15} />
              <span className="text-xs">© 2026 Astra</span>
            </div>
            <div className="hidden md:block">Take the first step toward something only you can build.</div>
          </div>
        </GlassSurface>
      </footer>
    </div>
  );
};

export default Home;
