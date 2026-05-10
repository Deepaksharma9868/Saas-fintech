import { Landmark, Home, Building2, GraduationCap, ChevronRight } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function Loans() {
  const loanTypes = [
    { title: 'Personal loan', desc: 'Quick and flexible personal loans designed to support your financial needs with simple applications, fast approvals, and competitive interest rates.', icon: Landmark, tag: 'PERSONAL LOAN' },
    { title: 'Home Loan', desc: 'Secure the home of your dreams with our tailored home loan options. Competitive rates and flexible repayment plans made just for you.', icon: Home, tag: 'HOME LOAN' },
    { title: 'Business Loan', desc: 'Fuel your business growth with our comprehensive business loan solutions for expansion, equipment, or working capital.', icon: Building2, tag: 'BUSINESS LOAN' },
    { title: 'Student Loan', desc: 'Invest in your future with education loans that cover tuition and living expenses with low interest and flexible grace periods.', icon: GraduationCap, tag: 'STUDENT LOAN' },
  ];

  return (
    <div className="space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-4xl font-display font-bold">Financial Solutions for Every Need</h2>
        <p className="text-zinc-500">Explore our range of flexible loan options designed to support your personal and business goals.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {loanTypes.map((loan) => {
          const Icon = loan.icon;
          return (
            <GlassCard key={loan.title} className="group hover:bg-white/10 transition-all duration-300 p-8 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center border border-brand-primary/20 mb-6 group-hover:scale-110 transition-transform">
                <Icon className="w-8 h-8 text-brand-primary" />
              </div>
              <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-2">{loan.tag}</span>
              <h3 className="text-xl font-bold mb-3">{loan.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed mb-6">
                {loan.desc}
              </p>
              <button className="flex items-center gap-2 text-sm font-bold text-brand-primary hover:text-white transition-colors">
                Apply Now <ChevronRight className="w-4 h-4" />
              </button>
            </GlassCard>
          );
        })}
      </div>

      <div className="pt-12 border-t border-white/5 text-center">
         <p className="text-lg font-medium text-zinc-400">Trusted by <span className="text-white">100+ companies</span> to streamline their financial processes.</p>
      </div>
    </div>
  );
}
