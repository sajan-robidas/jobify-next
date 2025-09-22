"use client";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {getChartsDataAction} from "@/utils/actions";
import {useQuery} from "@tanstack/react-query";

function ChartsContainer() {
  const {data} = useQuery({
    queryKey: ["charts"],
    queryFn: () => getChartsDataAction(),
  });
  console.log(data);
  return (
    <section className="mt-16">
      <h1 className="text-4xl font-semibold text-center">
        Monthly Applications
      </h1>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data} margin={{top: 50}}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis allowDecimals={false} />

          <Tooltip />
          <Bar dataKey="count" fill="#2563eb" barSize={75} />
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
}

export default ChartsContainer;
