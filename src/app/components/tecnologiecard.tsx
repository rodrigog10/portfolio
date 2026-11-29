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
        className="group flex w-full min-w-0 flex-col items-center rounded-xl p-2 font-poppins sm:p-4"
      >
        <Icon
          className="h-9 w-9 shrink-0 transition-[filter] duration-200 ease-in-out group-hover:drop-shadow-[0_0_4px_rgba(103,232,249,0.3)] sm:h-12 sm:w-12 md:h-14 md:w-14"
          style={{ color: iconColor }}
        />
        <span className="mt-2 max-w-full rounded-full px-2 py-1 text-center text-xs font-medium text-slate-100 backdrop-blur-md sm:px-3 sm:text-sm">
          {nome}
        </span>
      </div>
    </HoverGrow>
  );
}
