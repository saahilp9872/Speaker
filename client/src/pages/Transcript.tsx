import Layout from "@/components/Layout";
import { ArrowLeft, Play, MoreHorizontal, Zap, MessageCircle, Share2, CheckCircle2, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

const transcriptData = [
  {
    speaker: "Interviewer",
    text: "Can you tell me about a time you had to handle a difficult stakeholder?",
    time: "00:15",
    type: "question"
  },
  {
    speaker: "You",
    text: "Absolutely. In my previous role, I was leading the redesign of our core product. The VP of Sales was very concerned about changing the workflow.",
    time: "00:22",
    type: "answer",
    insight: {
      type: "good",
      message: "Strong opening context with STAR method."
    }
  },
  {
    speaker: "You",
    text: "I, uh, basically told him that the data supports the change and he needs to trust the process.",
    time: "00:35",
    type: "answer",
    insight: {
      type: "improvement",
      message: "Tone could be perceived as dismissive. Try 'I walked him through the data...'"
    }
  },
  {
    speaker: "Interviewer",
    text: "How did he react to that?",
    time: "00:45",
    type: "question"
  },
  {
    speaker: "You",
    text: "Initially hesitant, but after I showed him the user testing recordings, he understood the pain points we were solving.",
    time: "00:50",
    type: "answer"
  }
];

export default function Transcript() {
  return (
    <Layout>
      <div className="flex flex-col h-full bg-slate-50">
        {/* Header */}
        <div className="bg-white px-6 py-4 shadow-sm border-b border-slate-100 sticky top-0 z-10">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <a className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition-colors">
                <ArrowLeft size={20} className="text-slate-700" />
              </a>
            </Link>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="text-slate-500">
                <Share2 size={20} />
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-500">
                <MoreHorizontal size={20} />
              </Button>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-bold text-xl text-slate-900">Behavioral Mock</h1>
              <p className="text-xs text-slate-500">Nov 24, 2025 • 15 min session</p>
            </div>
            <Link href="/feedback">
              <Button size="sm" className="bg-primary hover:bg-blue-700 text-white rounded-full px-4 h-8 text-xs font-medium shadow-lg shadow-blue-100">
                View Report
              </Button>
            </Link>
          </div>
          
          {/* Player controls mini */}
          <div className="mt-6 bg-slate-100 rounded-xl p-3 flex items-center gap-3">
            <button className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-900 hover:scale-105 transition-transform">
              <Play size={14} fill="currentColor" className="ml-0.5" />
            </button>
            <div className="h-1 flex-1 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full w-1/3 bg-primary rounded-full" />
            </div>
            <span className="text-[10px] font-mono text-slate-500">04:20</span>
          </div>
        </div>

        {/* Transcript Content */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-6 pb-8">
            {transcriptData.map((item, i) => (
              <div key={i} className={cn("flex flex-col gap-2", item.speaker === "You" ? "items-end" : "items-start")}>
                <div className="flex items-center gap-2 px-2">
                  <span className={cn("text-[10px] font-bold uppercase tracking-wider", item.speaker === "You" ? "text-primary" : "text-slate-500")}>
                    {item.speaker}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{item.time}</span>
                </div>
                
                <div className={cn(
                  "max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed relative group",
                  item.speaker === "You" 
                    ? "bg-white text-slate-700 shadow-sm rounded-tr-sm border border-slate-100" 
                    : "bg-slate-200/50 text-slate-600 rounded-tl-sm"
                )}>
                  {item.text}
                  
                  {item.insight && (
                    <div className={cn(
                      "absolute -bottom-3 right-4 px-2 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-sm border",
                      item.insight.type === "good" 
                        ? "bg-green-50 text-green-700 border-green-100" 
                        : "bg-amber-50 text-amber-700 border-amber-100"
                    )}>
                      {item.insight.type === "good" ? <CheckCircle2 size={10} /> : <Zap size={10} />}
                      <span>Insight</span>
                    </div>
                  )}
                </div>

                {item.insight && (
                  <div className={cn(
                    "max-w-[80%] mt-1 p-3 rounded-xl text-xs flex gap-2 items-start animate-in fade-in slide-in-from-top-2",
                    item.insight.type === "good" ? "bg-green-50/50 text-green-800" : "bg-amber-50/50 text-amber-800"
                  )}>
                    {item.insight.type === "good" 
                      ? <CheckCircle2 size={14} className="mt-0.5 shrink-0" /> 
                      : <AlertCircle size={14} className="mt-0.5 shrink-0" />
                    }
                    {item.insight.message}
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </Layout>
  );
}