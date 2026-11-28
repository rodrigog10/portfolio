import { IconType } from "react-icons";
import HoverGrow from "./hovergrow";

type TecnologiaCardProps = {
  nome: string;
  Icon: IconType;
  iconColor: string;
};

export default function TecnologiaCard({ nome, Icon, iconColor }: TecnologiaCardProps) {
  return (
    <HoverGrow className="min-w-0">
      <div
        className="flex w-full min-w-0 flex-col items-center rounded-xl p-2 font-poppins sm:p-4
             transition duration-200 ease-in-out 
              hover:shadow-[1px_0_15px_#67e8f9] hover:drop-shadow-[0px_0_6px_rgba(103,232,249,0.3)] "
      >
        <Icon
          className="h-9 w-9 shrink-0 sm:h-12 sm:w-12 md:h-14 md:w-14"
          style={{ color: iconColor }}
        />
        <span className="mt-2 max-w-full rounded-full bg-white/5 px-2 py-1 text-center text-xs font-medium text-slate-100 backdrop-blur-md sm:px-3 sm:text-sm">
          {nome}
        </span>
      </div>
    </HoverGrow>
  );
}
