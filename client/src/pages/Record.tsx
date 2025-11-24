import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Mic, Pause, Square, Upload } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Record() {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [, setLocation] = useLocation();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setDuration(d => d + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStop = () => {
    setIsRecording(false);
    // Simulate processing time then redirect
    setTimeout(() => {
      setLocation("/transcript");
    }, 1000);
  };

  return (
    <Layout>
      <div className="h-full flex flex-col p-6 relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-12 z-10">
          <Link href="/">
            <a className="p-2 bg-white rounded-full shadow-sm hover:bg-slate-50 transition-colors">
              <ArrowLeft size={20} className="text-slate-700" />
            </a>
          </Link>
          <h2 className="font-bold text-lg text-slate-900">New Session</h2>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center z-10">
          
          {/* Timer */}
          <div className="text-5xl font-mono font-medium text-slate-900 mb-2 tracking-tighter">
            {formatTime(duration)}
          </div>
          <p className="text-slate-400 text-sm mb-12 font-medium uppercase tracking-widest">
            {isRecording ? "Recording..." : "Ready"}
          </p>

          {/* Visualization */}
          <div className="h-32 w-full flex items-center justify-center gap-1 mb-16">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "w-1.5 bg-gradient-to-t from-primary to-blue-400 rounded-full transition-all duration-150",
                  isRecording ? "animate-wave" : "h-2 bg-slate-200"
                )}
                style={{
                  animationDelay: `${i * 0.05}s`,
                  // Only set random height when NOT recording (static look) or let CSS handle it
                  height: isRecording ? undefined : "8px"
                }}
              />
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-6">
             {!isRecording ? (
               <>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="w-12 h-12 rounded-full border-2 border-slate-200 text-slate-500 hover:border-primary hover:text-primary"
                >
                  <Upload size={20} />
                </Button>

                <button
                  onClick={() => setIsRecording(true)}
                  className="w-24 h-24 rounded-full bg-primary shadow-xl shadow-blue-200 hover:shadow-blue-300 hover:scale-105 active:scale-95 transition-all flex items-center justify-center relative"
                >
                  <div className="absolute inset-0 rounded-full border-4 border-white/20 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />
                  <Mic size={40} className="text-white" />
                </button>
                 
                <div className="w-12" /> {/* Spacer for symmetry */}
               </>
             ) : (
               <>
                 <Button 
                   onClick={() => setIsRecording(false)}
                   className="w-14 h-14 rounded-full bg-amber-100 text-amber-600 hover:bg-amber-200 hover:text-amber-700 border-none"
                 >
                   <Pause size={24} fill="currentColor" />
                 </Button>

                 <Button 
                   onClick={handleStop}
                   className="w-20 h-20 rounded-full bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-200 hover:scale-105 active:scale-95 transition-all border-none"
                 >
                   <Square size={32} fill="currentColor" />
                 </Button>
               </>
             )}
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
      </div>
    </Layout>
  );
}