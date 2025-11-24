import Layout from "@/components/Layout";
import { Check, Clock, TrendingUp, ChevronRight } from "lucide-react";
import { Link } from "wouter";

export default function History() {
  const sessions = [
    { id: 1, title: "Product Manager Mock", date: "Today, 10:30 AM", score: 92, duration: "15 min", type: "Behavioral" },
    { id: 2, title: "System Design Practice", date: "Yesterday, 4:00 PM", score: 78, duration: "25 min", type: "Technical" },
    { id: 3, title: "Leadership Questions", date: "Nov 22, 2025", score: 85, duration: "10 min", type: "Soft Skills" },
    { id: 4, title: "Intro Pitch Rehearsal", date: "Nov 20, 2025", score: 88, duration: "5 min", type: "Intro" },
    { id: 5, title: "Salary Negotiation", date: "Nov 18, 2025", score: 72, duration: "12 min", type: "Negotiation" },
  ];

  return (
    <Layout>
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">History</h1>
        
        {/* Stats Row */}
        <div className="flex gap-4 mb-8 overflow-x-auto no-scrollbar pb-2">
          <div className="min-w-[140px] bg-blue-600 rounded-2xl p-4 text-white shadow-lg shadow-blue-200">
            <div className="text-3xl font-bold mb-1">12</div>
            <div className="text-xs text-blue-100 font-medium uppercase tracking-wider">Sessions Completed</div>
          </div>
          <div className="min-w-[140px] bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
            <div className="text-3xl font-bold text-slate-900 mb-1">4.5<span className="text-sm text-slate-400">hrs</span></div>
            <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Practice Time</div>
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-6 relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-2 bottom-0 w-0.5 bg-slate-100 -z-10" />

          {sessions.map((session, i) => (
            <Link key={session.id} href="/transcript">
              <a className="flex gap-4 group">
                <div className="relative mt-1">
                  <div className="w-10 h-10 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center shadow-sm z-10 group-hover:border-primary group-hover:scale-110 transition-all">
                    <Check size={16} className="text-primary" />
                  </div>
                </div>
                
                <div className="flex-1 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">{session.title}</h3>
                      <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] rounded-md mt-1 font-medium">
                        {session.type}
                      </span>
                    </div>
                    <div className={`text-lg font-bold ${
                      session.score >= 90 ? 'text-green-600' : 
                      session.score >= 80 ? 'text-blue-600' : 'text-amber-600'
                    }`}>
                      {session.score}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2 border-t border-slate-50 mt-2">
                    <div className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                      <span className="flex items-center gap-1"><Clock size={12} /> {session.date}</span>
                      <span>•</span>
                      <span>{session.duration}</span>
                    </div>
                    <ChevronRight size={14} className="text-slate-300 group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </a>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}