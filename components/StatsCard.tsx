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
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-gray-500">{title}</h3>
  
        <p className={`text-4xl font-bold mt-4 ${color}`}>
          {value}
        </p>
      </div>
    );
  }