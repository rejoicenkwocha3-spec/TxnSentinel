"use client";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
export function ScoreChart({ data }: { data: { band: string; count: number }[] }) {
  return (
    <div className="h-64"><ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" /><XAxis dataKey="band" fontSize={12} /><YAxis allowDecimals={false} fontSize={12} /><Tooltip /><Bar dataKey="count" fill="#6b7a52" radius={[6, 6, 0, 0]} /></BarChart>
    </ResponsiveContainer></div>
  );
}
