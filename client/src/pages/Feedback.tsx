import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2, Download, Star, TrendingUp, Mic2, Clock, Brain } from "lucide-react";
import { Link } from "wouter";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar, XAxis, Tooltip } from "recharts";

const skillsData = [
  { subject: 'Clarity', A: 120, fullMark: 150 },
  { subject: 'Confidence', A: 98, fullMark: 150 },
  { subject: 'Pacing', A: 86, fullMark: 150 },
  { subject: 'Content', A: 99, fullMark: 150 },
  { subject: 'Tone', A: 85, fullMark: 150 },
  { subject: 'Empathy', A: 65, fullMark: 150 },
];

const pacingData = [
  { name: 'Start', val: 40 },
  { name: 'Mid', val: 70 },
  { name: 'Climax', val: 60 },
  { name: 'End', val: 85 },
];

export default function Feedback() {
  return (
    <Layout>
      <div className="min-h-full bg-slate-50 pb-8">
        {/* Header */}
        <div className="bg-white px-6 py-4 shadow-sm sticky top-0 z-10">
          <div className="flex items-center justify-between mb-2">
            <Link href="/transcript">
              <a className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition-colors">
                <ArrowLeft size={20} className="text-slate-700" />
              </a>
            </Link>
            <h1 className="font-bold text-lg text-slate-900">Analysis</h1>
            <div className="w-8" />
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Overall Score */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-green-400" />
            <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-2">Overall Score</p>
            <div className="text-6xl font-bold text-slate-900 mb-2 tracking-tighter">
              92<span className="text-2xl text-slate-400 font-normal">/100</span>
            </div>
            <p className="text-green-600 font-medium text-sm flex items-center justify-center gap-1">
              <TrendingUp size={14} /> Top 5% of candidates
            </p>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                <Mic2 size={20} />
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-slate-900">Clear</div>
                <div className="text-[10px] text-slate-500 uppercase font-bold">Audio Quality</div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                <Clock size={20} />
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-slate-900">145wpm</div>
                <div className="text-[10px] text-slate-500 uppercase font-bold">Speaking Rate</div>
              </div>
            </div>
          </div>

          {/* Radar Chart */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Brain size={18} className="text-primary" />
              Skill Breakdown
            </h3>
            <div className="h-64 w-full -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillsData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                  <Radar
                    name="Mike"
                    dataKey="A"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    fill="hsl(var(--primary))"
                    fillOpacity={0.2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Feedback Sections */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 px-1">Key Takeaways</h3>
            
            <div className="bg-green-50 border border-green-100 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-2 text-green-800 font-bold">
                <Star size={16} fill="currentColor" />
                Strengths
              </div>
              <ul className="space-y-2 text-sm text-green-900/80 list-disc list-inside marker:text-green-500">
                <li>Excellent use of the STAR method in behavioral answers.</li>
                <li>Voice projection and clarity were consistent throughout.</li>
              </ul>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-2 text-slate-800 font-bold">
                <TrendingUp size={16} className="text-primary" />
                Opportunities
              </div>
              <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside marker:text-slate-300">
                <li>Try to reduce filler words ("um", "like") during transition phrases.</li>
                <li>Pause for 2-3 seconds before answering complex questions to show thought.</li>
              </ul>
            </div>
          </div>
          
          <div className="h-12" /> {/* Bottom padding for nav */}
        </div>
      </div>
    </Layout>
  );
}