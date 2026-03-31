import { useState } from 'react';
import { Heart, IndianRupee, CheckCircle2 } from 'lucide-react';

const campaigns = [
  { id: 'c1', title: 'Education Fund for Underprivileged Children', description: 'Help sponsor education for children from low-income families. Covers school fees, uniforms, books, and stationery.', raised: 245000, goal: 500000, donors: 89, icon: '📚' },
  { id: 'c2', title: 'Community Health Equipment', description: 'Purchase medical equipment for community health camps — BP monitors, glucometers, ECG machines, and first aid kits.', raised: 180000, goal: 300000, donors: 62, icon: '🏥' },
  { id: 'c3', title: 'Green Initiative — Tree Plantation', description: 'Fund the plantation of 1000 trees across the area. Includes saplings, soil, fencing, and maintenance for 2 years.', raised: 95000, goal: 150000, donors: 41, icon: '🌳' },
  { id: 'c4', title: 'Senior Citizens Welfare Fund', description: 'Support recreational activities, health checkups, and emergency assistance for senior citizens in the community.', raised: 120000, goal: 200000, donors: 55, icon: '👴' },
  { id: 'c5', title: 'Sports Equipment & Ground Maintenance', description: 'Upgrade sports facilities — cricket nets, football goals, badminton courts, and ground maintenance equipment.', raised: 75000, goal: 250000, donors: 33, icon: '⚽' },
];

const amounts = [500, 1000, 2000, 5000, 10000];

export function DonationsPage() {
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [donated, setDonated] = useState<Set<string>>(new Set());
  const [showSuccess, setShowSuccess] = useState(false);

  const handleDonate = (campaignId: string) => {
    const amount = selectedAmount || Number(customAmount);
    if (!amount || amount <= 0) return;
    setDonated(prev => new Set(prev).add(campaignId));
    setShowSuccess(true);
    setSelectedCampaign(null);
    setSelectedAmount(null);
    setCustomAmount('');
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="p-4 md:p-6 animate-fade-in">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-white">Donations</h1>
        <p className="text-sm text-white/40 mt-0.5">Support community initiatives and make a difference</p>
      </div>

      {/* Success toast */}
      {showSuccess && (
        <div className="fixed top-20 right-4 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-5 h-5" />
          <span className="text-sm font-medium">Thank you for your generous donation!</span>
        </div>
      )}

      {/* Donation Modal */}
      {selectedCampaign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSelectedCampaign(null)} />
          <div className="relative glass rounded-2xl p-6 w-full max-w-md bg-[#1a2332]">
            <h3 className="text-lg font-semibold text-white mb-1">Make a Donation</h3>
            <p className="text-xs text-white/40 mb-5">{campaigns.find(c => c.id === selectedCampaign)?.title}</p>

            <p className="text-xs text-white/50 mb-3">Select Amount</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {amounts.map(amt => (
                <button key={amt} onClick={() => { setSelectedAmount(amt); setCustomAmount(''); }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedAmount === amt ? 'bg-blue-600 text-white ring-2 ring-blue-400/50' : 'bg-white/5 text-white/50 hover:bg-white/10'
                  }`}>
                  ₹{amt.toLocaleString()}
                </button>
              ))}
            </div>

            <div className="relative mb-5">
              <IndianRupee className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/20" />
              <input
                type="number"
                value={customAmount}
                onChange={e => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
                placeholder="Enter custom amount"
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/40"
              />
            </div>

            <div className="flex gap-3 justify-end">
              <button onClick={() => setSelectedCampaign(null)} className="text-white/40 hover:text-white text-sm px-4 py-2">Cancel</button>
              <button onClick={() => handleDonate(selectedCampaign)}
                className="bg-red-500 hover:bg-red-400 text-white text-sm px-5 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2">
                <Heart className="w-4 h-4" /> Donate {selectedAmount ? `₹${selectedAmount.toLocaleString()}` : customAmount ? `₹${Number(customAmount).toLocaleString()}` : ''}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {campaigns.map(campaign => {
          const pct = Math.round((campaign.raised / campaign.goal) * 100);
          return (
            <div key={campaign.id} className="glass rounded-2xl p-5">
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl">{campaign.icon}</span>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-white/90">{campaign.title}</h3>
                  <p className="text-xs text-white/35 mt-1 line-clamp-2">{campaign.description}</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-white/40 mb-1.5">
                <span>₹{campaign.raised.toLocaleString()} raised</span>
                <span>Goal: ₹{campaign.goal.toLocaleString()}</span>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mb-3">
                <div className="h-full rounded-full bg-gradient-to-r from-red-500 to-pink-500 transition-all duration-500" style={{ width: `${pct}%` }} />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[10px] text-white/25">{campaign.donors} donors · {pct}% funded</span>
                {donated.has(campaign.id) ? (
                  <span className="text-xs text-emerald-400 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Donated</span>
                ) : (
                  <button onClick={() => setSelectedCampaign(campaign.id)}
                    className="bg-red-500/15 hover:bg-red-500/25 text-red-400 px-4 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5" /> Donate
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
