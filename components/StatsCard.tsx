import {
  ArrowUpRight,
} from "lucide-react";

type StatsCardProps = {
  title: string;
  value: string;
  color: string;
};

export default function StatsCard({
  title,
  value,
  color,
}: StatsCardProps) {
  return (
    <div className="group rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

      <div className="flex items-center justify-between">

        <h3 className="text-gray-700 font-semibold">
          {title}
        </h3>

        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">

          <ArrowUpRight
            size={20}
            className="text-blue-600"
          />

        </div>

      </div>

      <h1 className={`text-5xl font-extrabold mt-6 ${color}`}>
        {value}
      </h1>

      <div className="mt-6">

        <span className="inline-block rounded-full bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1">
          Live Stats
        </span>

      </div>

    </div>
  );
}