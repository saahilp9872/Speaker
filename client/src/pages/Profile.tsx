import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { FileText, Settings, ChevronRight, User, Mail, Briefcase, GraduationCap } from "lucide-react";
import logo from "@assets/generated_images/modern_minimalist_app_icon_for_interview_coach.png";

export default function Profile() {
  return (
    <Layout>
      <div className="pb-8">
        {/* Header Profile Card */}
        <div className="bg-white p-6 pb-8 rounded-b-[2.5rem] shadow-sm border-b border-slate-100 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-blue-50 to-transparent -z-10" />
            
            <div className="w-24 h-24 mx-auto rounded-full border-4 border-white shadow-lg mb-4 overflow-hidden">
               <img src={logo} alt="Profile" className="w-full h-full object-cover" />
            </div>
            
            <h1 className="text-2xl font-bold text-slate-900">Alex Johnson</h1>
            <p className="text-slate-500 text-sm mb-4">Product Manager • Tech Industry</p>
            
            <div className="flex justify-center gap-2">
              <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-medium">Mid-Level</span>
              <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-medium">Open to work</span>
            </div>
        </div>

        {/* Resume Section */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg text-slate-900">Resume</h3>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 hover:bg-blue-50">Edit</Button>
          </div>
          
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 group cursor-pointer hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
              <FileText size={24} />
            </div>
            <div className="flex-1">
              <div className="font-bold text-slate-900 text-sm">alex_resume_v4.pdf</div>
              <div className="text-xs text-slate-400">Uploaded 2 days ago • 2.4 MB</div>
            </div>
            <ChevronRight size={16} className="text-slate-300" />
          </div>
        </div>

        {/* Settings List */}
        <div className="p-6 pt-0 space-y-6">
          <div>
            <h3 className="font-bold text-lg text-slate-900 mb-4">Account</h3>
            <div className="space-y-1 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              {[
                { icon: User, label: "Personal Information", value: "Alex Johnson" },
                { icon: Mail, label: "Email", value: "alex@example.com" },
                { icon: Briefcase, label: "Target Role", value: "Product Manager" },
                { icon: GraduationCap, label: "Experience Level", value: "5-8 Years" },
              ].map((item, i) => (
                <div key={i} className="flex items-center p-4 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 mr-3">
                    <item.icon size={14} />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-slate-400 font-medium">{item.label}</div>
                    <div className="text-sm text-slate-900 font-medium">{item.value}</div>
                  </div>
                  <ChevronRight size={16} className="text-slate-300" />
                </div>
              ))}
            </div>
          </div>
          
          <Button variant="outline" className="w-full rounded-xl h-12 text-slate-500 border-slate-200 hover:bg-slate-50 hover:text-slate-900">
            Log Out
          </Button>
        </div>
      </div>
    </Layout>
  );
}