
import Image from "next/image";
import profileImage from "./image.jpeg";
import PageOpacity from "./pageopacity";



export default function Header() {
    return (
        <div className="mt-24 px-6 md:px-10">
            <PageOpacity>

                <div className="flex flex-col items-start gap-8 text-slate-100">

                    <div>
                        <Image
                            src={profileImage}
                            alt="Rodrigo"
                            className=" h-36 w-36 border-slate-800 border-5 rounded-full object-cover transition-transform duration-300 hover:scale-105 md:h-64 md:w-64"
                        />
                        <h1 className="text-[2.5rem] text-slate-200 md:text-[6rem] md:font-medium">
                            hi, <span className="md:hidden"><br /></span>
                            i&apos;m{" "}
                            <span className="relative inline-block after:absolute after:bottom-2 after:left-0 after:h-[3px] after:w-0 after:bg-cyan-300 after:transition-all after:duration-300 hover:after:w-full">
                                Rodrigo
                            </span>
                            <span className="inline-block animate-[wave_2.5s_infinite] px-2 [transform-origin:70%_70%]">
                                👋
                            </span>
                        </h1>
                        <div className="mt-2 flex flex-col items-start gap-2 text-sm font-medium sm:text-base  pb-8">
                            <span className="text-slate-300">back-end developer</span>
                            <span className="text-slate-300">recife - brazil</span>
                            <span className="text-slate-300">
                                student at{" "}
                                <span className="relative text-orange-400 drop-shadow-[0_0_6px_#fb923c] transition-all duration-300 hover:drop-shadow-[0_0_12px_#fb923c] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-orange-400 after:transition-all after:duration-300 hover:after:w-full">
                                    cesar school
                                </span>
                            </span>
                        </div>
                    </div>
                </div>
            </PageOpacity>
        </div>
    );
}