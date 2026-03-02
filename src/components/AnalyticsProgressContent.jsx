import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList, Label } from 'recharts';

const stackedData = [
    { name: 'Item 1', series1: 8, series2: 8, series3: 4 },
    { name: 'Item 2', series1: 12, series2: 10, series3: 8 },
    { name: 'Item 3', series1: 16, series2: 10, series3: 10 },
    { name: 'Item 4', series1: 20, series2: 24, series3: 6 },
];

const barData = [
    { name: 'Item 1', value: 13451 },
    { name: 'Item 2', value: 11839 },
    { name: 'Item 3', value: 10463 },
    { name: 'Item 4', value: 10338 },
    { name: 'Item 5', value: 8692 },
    { name: 'Item 6', value: 6396 },
    { name: 'Item 7', value: 6045 },
    { name: 'Item 8', value: 5567 },
    { name: 'Item 9', value: 5094 },
    { name: 'Item 10', value: 5058 },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white/90 backdrop-blur-sm border border-slate-200 p-3 rounded-lg shadow-lg">
                <p className="font-semibold text-slate-800">{label}</p>
                {payload.map((entry, index) => (
                    <p key={index} style={{ color: entry.color }} className="text-sm font-medium">
                        {entry.name || 'Value'}: {entry.value}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export default function AnalyticsProgressContent() {
    return (
        <div className="flex-1 h-full overflow-y-auto px-8 pb-12 slim-scrollbar min-h-0 relative">
            {/* Decorative background box for the scroll area */}
            <div className="absolute top-0 left-8 right-8 bottom-0 bg-[#fcfcfc]/60 backdrop-blur-3xl rounded-b-[2rem] border-x border-b border-white -z-10 shadow-[0_8px_32px_rgba(0,0,0,0.01)]"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-8 pt-6 pb-12 w-full max-w-6xl mx-auto"
            >
                <header>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-800">Analytics/Progression</h1>
                    <p className="text-slate-500 mt-2 font-medium">Analyze your learning patterns and track statistical improvements over time.</p>
                </header>

                <div className="grid lg:grid-cols-2 gap-8 items-start">

                    {/* Left Chart: Stacked Bar */}
                    <motion.div
                        whileHover={{ y: -2 }}
                        className="w-full bg-white rounded-3xl p-6 md:p-8 border border-slate-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300"
                    >
                        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <span className="w-2 h-6 bg-cyan-400 rounded-full inline-block"></span>
                            Some Charts
                        </h2>

                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={stackedData}
                                    margin={{ top: 20, right: 30, left: -20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }}
                                        dy={10}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }}
                                    />
                                    <Tooltip cursor={{ fill: '#f8fafc' }} content={<CustomTooltip />} />
                                    <Legend
                                        wrapperStyle={{ paddingTop: '20px' }}
                                        iconType="circle"
                                        formatter={(value) => <span className="text-slate-600 font-medium text-sm ml-1">{value}</span>}
                                    />
                                    <Bar dataKey="series1" name="Series 1" stackId="a" fill="#67e8f9" radius={[0, 0, 4, 4]} />
                                    <Bar dataKey="series2" name="Series 2" stackId="a" fill="#38bdf8" />
                                    <Bar dataKey="series3" name="Series 3" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Right Chart: Value-Labeled Bar */}
                    <motion.div
                        whileHover={{ y: -2 }}
                        className="w-full bg-white rounded-3xl p-6 md:p-8 border border-slate-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300 relative"
                    >
                        <h2 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-2">
                            <span className="w-2 h-6 bg-teal-400 rounded-full inline-block"></span>
                            Some Charts
                        </h2>

                        {/* Year Label */}
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 rotate-90 origin-right text-slate-600 font-bold tracking-widest text-sm whitespace-nowrap opacity-60">
                            YEAR 1
                        </div>

                        <div className="h-[350px] w-full pr-8">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={barData}
                                    margin={{ top: 30, right: 10, left: 0, bottom: 40 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={({ x, y, payload }) => (
                                            <g transform={`translate(${x},${y})`}>
                                                <text
                                                    x={0}
                                                    y={0}
                                                    dy={16}
                                                    textAnchor="end"
                                                    fill="#64748b"
                                                    transform="rotate(-90)"
                                                    fontSize={11}
                                                    fontWeight={500}
                                                >
                                                    {payload.value}
                                                </text>
                                            </g>
                                        )}
                                    />
                                    <YAxis
                                        axisLine={true}
                                        tickLine={true}
                                        tick={{ fill: '#64748b', fontSize: 11, fontWeight: 500 }}
                                        tickFormatter={(val) => val === 0 ? '0' : '5,000'} // simplified for mockup match
                                        ticks={[0, 5000, 10000]}
                                    />
                                    <Tooltip cursor={{ fill: '#f8fafc' }} content={<CustomTooltip />} />
                                    <Bar dataKey="value" fill="#5eead4" radius={[2, 2, 0, 0]} maxBarSize={40}>
                                        <LabelList
                                            dataKey="value"
                                            position="top"
                                            angle={-90}
                                            offset={25}
                                            style={{
                                                fill: '#475569',
                                                fontSize: '11px',
                                                fontWeight: 600,
                                            }}
                                        />
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                </div>
            </motion.div>
        </div>
    );
}
