import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mic, Upload, Play, TrendingUp, Award, Calendar } from "lucide-react";
import { Link } from "wouter";
import logo from "@assets/generated_images/modern_minimalist_app_icon_for_interview_coach.png";

export default function Home() {
  return (
    <Layout>
      <div className="p-6 space-y-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Good Morning, Alex</h1>
            <p className="text-slate-500 text-sm">Ready to ace your next interview?</p>
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
            <img src={logo} alt="User Avatar" className="w-full h-full object-cover" />
          </div>
        </header>

        {/* Progress Summary */}
        <section className="bg-gradient-to-br from-primary to-blue-600 rounded-3xl p-6 text-white shadow-lg shadow-blue-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
              <Award size={16} className="text-white" />
              <span className="text-xs font-semibold">Top 10% Performer</span>
            </div>
            <Link href="/feedback">
              <a className="text-xs font-medium text-blue-100 hover:text-white flex items-center gap-1">
                View Report <TrendingUp size={12} />
              </a>
            </Link>
          </div>
          
          <div className="flex justify-between items-end">
            <div>
              <div className="text-4xl font-bold mb-1">87<span className="text-xl text-blue-200">%</span></div>
              <div className="text-sm text-blue-100">Confidence Score</div>
            </div>
            <div className="h-12 w-24 flex items-end gap-1">
              {[40, 60, 45, 70, 87].map((h, i) => (
                <div 
                  key={i} 
                  className="w-full bg-white/30 rounded-t-sm transition-all duration-500 hover:bg-white/50"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-2 gap-4">
          <Link href="/record">
            <a className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:border-primary/50 transition-all hover:shadow-md active:scale-95">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Mic size={48} className="text-primary" />
              </div>
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                <Mic size={24} />
              </div>
              <h3 className="font-bold text-slate-900">Record</h3>
              <p className="text-xs text-slate-500 mt-1">Start a new session</p>
            </a>
          </Link>

          <Link href="/record">
            <a className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:border-green-500/50 transition-all hover:shadow-md active:scale-95">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Upload size={48} className="text-green-600" />
              </div>
              <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-4 text-green-600 group-hover:scale-110 transition-transform">
                <Upload size={24} />
              </div>
              <h3 className="font-bold text-slate-900">Upload</h3>
              <p className="text-xs text-slate-500 mt-1">Analyze existing file</p>
            </a>
          </Link>
        </section>

        {/* Recent Insights */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg text-slate-900">Recent Insights</h3>
            <Link href="/history">
              <a className="text-sm text-primary font-medium">See All</a>
            </Link>
          </div>

          <div className="space-y-3">
            {[
              { title: "Product Manager Mock", date: "Today, 10:30 AM", score: 92, color: "text-green-600", bg: "bg-green-50" },
              { title: "Behavioral Questions", date: "Yesterday", score: 78, color: "text-amber-600", bg: "bg-amber-50" },
              { title: "System Design Intro", date: "Nov 20", score: 85, color: "text-blue-600", bg: "bg-blue-50" },
            ].map((item, i) => (
              <Link key={i} href="/transcript">
                <a className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all active:scale-[0.98]">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                      <Play size={16} fill="currentColor" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Calendar size={10} /> {item.date}
                      </p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold ${item.bg} ${item.color}`}>
                    {item.score}
                  </div>
                </a>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}