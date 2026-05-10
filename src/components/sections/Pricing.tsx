import { useState } from 'react';
import { Check, Info, BadgeDollarSign } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'BASIC',
      basePrice: 19,
      desc: 'For all individuals and starters who want to start with domaining.',
      features: ['Basic financial analytics', 'Expense tracking', 'Secure transactions', 'Email support'],
      cta: 'Start free 14-day Trial',
      popular: false,
    },
    {
      name: 'PROFESSIONAL',
      basePrice: 49,
      desc: 'For professional domain names investors with a big portfolio.',
      features: ['Advanced analytics dashboard', 'Payment & transfer management', 'Risk monitoring tools', 'Priority support', 'Custom reports'],
      cta: 'Start free 14-day Trial',
      popular: true,
    },
    {
      name: 'ADVANCED',
      basePrice: 99,
      desc: 'For large-scale enterprises and high-frequency traders.',
      features: ['Full financial platform access', 'Dedicated account manager', 'Custom integrations', 'Advanced security', '24/7 support'],
      cta: 'Start free 14-day Trial',
      popular: false,
    }
  ];

  return (
    <div className="space-y-16">
      <div className="text-center flex flex-col items-center gap-8">
        <div className="space-y-4">
           <h2 className="text-5xl font-display font-bold">Pick a plan that's <span className="relative inline-block">right for you<div className="absolute -bottom-2 left-0 w-full h-1 bg-brand-primary/50 blur-sm rounded-full" /></span></h2>
           <p className="text-zinc-500 max-w-xl mx-auto">Pricing plans for businesses at every stage of growth. Try our risk-free for 14 days. No credit card required.</p>
        </div>
        
        <div className="bg-white/5 p-1 rounded-2xl flex items-center border border-white/10 relative">
          <button 
            onClick={() => setBillingCycle('monthly')}
            className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all ${billingCycle === 'monthly' ? 'bg-white/10 text-white shadow-xl' : 'text-zinc-500 hover:text-white'}`}
          >
            Monthly
          </button>
          <button 
            onClick={() => setBillingCycle('yearly')}
            className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all relative ${billingCycle === 'yearly' ? 'bg-white/10 text-white shadow-xl' : 'text-zinc-500 hover:text-white'}`}
          >
            Yearly
            <span className="absolute -top-4 -right-12 px-2 py-0.5 bg-brand-primary text-black text-[9px] font-black rounded-full uppercase tracking-tighter shadow-lg shadow-brand-primary/20">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {plans.map((plan) => {
          const displayPrice = billingCycle === 'monthly' 
            ? plan.basePrice 
            : Math.floor(plan.basePrice * 0.8);

          return (
            <GlassCard key={plan.name} className={`relative flex flex-col p-8 ${plan.popular ? 'bg-white/10 border-brand-primary ring-2 ring-brand-primary ring-opacity-20' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-6 px-3 py-1 bg-brand-primary text-black text-[10px] font-bold rounded-lg uppercase tracking-widest">
                  Popular
                </div>
              )}
              <div className="mb-8">
                <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase px-3 py-1 bg-white/5 rounded-md">{plan.name}</span>
                <div className="mt-8 flex items-baseline gap-1">
                   <span className="text-6xl font-display font-bold">${displayPrice}</span>
                   <span className="text-zinc-500 text-sm font-medium">/mo</span>
                </div>
                {billingCycle === 'yearly' && (
                  <p className="text-[10px] text-brand-primary font-bold mt-1 uppercase tracking-widest">Billed annually (${displayPrice * 12}/year)</p>
                )}
                <p className="text-sm text-zinc-500 mt-6 leading-relaxed">{plan.desc}</p>
              </div>

              <div className="space-y-4 flex-1">
                 {plan.features.map(f => (
                   <div key={f} className="flex items-center gap-3">
                     <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                       <Check className="w-3 h-3 text-emerald-400" />
                     </div>
                     <span className="text-sm text-zinc-400">{f}</span>
                   </div>
                 ))}
              </div>

              <button className={`w-full glass-button mt-10 font-bold ${plan.popular ? 'btn-primary' : 'bg-black text-white hover:bg-zinc-900 border border-white/5'}`}>
                 {plan.cta}
              </button>
              <p className="text-[10px] text-zinc-600 text-center mt-4">No credit card required</p>
            </GlassCard>
          );
        })}
      </div>

      <div className="max-w-4xl mx-auto py-12 flex flex-col md:flex-row items-center justify-between gap-8 border-y border-white/5">
         <div className="text-center md:text-left space-y-2">
            <h4 className="text-2xl font-bold">Try our 100% free Plan</h4>
            <p className="text-zinc-500 text-sm">Get started with our free plan and make 10 lookups per month absolutely free!</p>
         </div>
         <button className="glass-button btn-primary px-10 py-4 flex items-center gap-2">Signup for Free <BadgeDollarSign className="w-4 h-4" /></button>
      </div>
    </div>
  );
}
