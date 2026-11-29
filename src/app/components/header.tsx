
import Image from "next/image";
import profileImage from "./image.jpeg";
import PageOpacity from "./pageopacity";
import HoverGrow from "@/app/components/hovergrow";



export default function Header() {
    return (
        <div className="mt-24 px-6 md:px-10">
            <div className="flex flex-col items-start gap-8 text-slate-100">

                <div>
                    <PageOpacity>
                        <div>
                            <Image
                                src={profileImage}
                                alt="Rodrigo"
                                className=" h-28 w-28 rounded-full object-cover transition-transform duration-300 hover:scale-105 md:h-54 md:w-54"
                            />

                            <h1 className=" mt-4 text-[2.5rem] text-slate-300 md:text-[6rem] md:font-medium">
                                <HoverGrow className="inline-block align-baseline">
                                    hello,
                                </HoverGrow>
                                <span className="md:hidden"><br /></span>{" "}
                                <HoverGrow className="inline-block align-baseline">
                                    i&apos;m
                                </HoverGrow>{" "}
                                <HoverGrow className="inline-block align-baseline">
                                    Rodrigo
                                </HoverGrow>
                                <span className="inline-block animate-[wave_2.5s_infinite] px-2 [transform-origin:70%_70%]">
                                    👋
                                </span>
                            </h1>

                        </div>
                    </PageOpacity>
                    <div className="mt-2 flex flex-col items-start gap-2 pb-8 text-sm font-medium sm:text-base">
                        <PageOpacity>
                            <span className="text-slate-300">back-end developer</span>
                        </PageOpacity>
                        <PageOpacity>
                            <span className="text-slate-300">recife - brazil</span>
                        </PageOpacity>
                        <span className="text-slate-300">
                            student at{" "}
                            <a
                                href="https://www.cesar.school/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative text-orange-400 drop-shadow-[0_0_6px_#fb923c] transition-all duration-300 hover:drop-shadow-[0_0_12px_#fb923c] focus-visible:drop-shadow-[0_0_12px_#fb923c] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-orange-400 after:transition-all after:duration-300 hover:after:w-full focus-visible:after:w-full"
                            >
                                cesar school
                            </a>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}