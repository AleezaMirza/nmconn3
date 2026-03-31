import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Plus, UserPlus, Shield, Users } from 'lucide-react';
import { regions } from '../../data/areas';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  area: string;
  avatar: string;
  status: 'active' | 'away';
}

export function TeamPage() {
  const { regionId, localAreaId } = useParams();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';

  const [showAddMember, setShowAddMember] = useState(false);

  const teamMembers: TeamMember[] = [
    { id: '1', name: 'Mr. Najeeb Mulla', role: 'Area Leader', phone: '+91 98765 43210', email: 'najeeb@nmconnect.in', area: areaName, avatar: 'NM', status: 'active' },
    { id: '2', name: 'Rahul Sharma', role: 'Community Coordinator', phone: '+91 98765 43211', email: 'rahul@nmconnect.in', area: areaName, avatar: 'RS', status: 'active' },
    { id: '3', name: 'Priya Deshmukh', role: 'Events Manager', phone: '+91 98765 43212', email: 'priya@nmconnect.in', area: areaName, avatar: 'PD', status: 'active' },
    { id: '4', name: 'Amit Patil', role: 'Development Lead', phone: '+91 98765 43213', email: 'amit@nmconnect.in', area: areaName, avatar: 'AP', status: 'away' },
    { id: '5', name: 'Sneha Kulkarni', role: 'Volunteer Coordinator', phone: '+91 98765 43214', email: 'sneha@nmconnect.in', area: areaName, avatar: 'SK', status: 'active' },
  ];

  const roleColors: Record<string, string> = {
    'Area Leader': 'bg-emerald-500/15 text-emerald-400',
    'Community Coordinator': 'bg-blue-500/15 text-blue-400',
    'Events Manager': 'bg-purple-500/15 text-purple-400',
    'Development Lead': 'bg-amber-500/15 text-amber-400',
    'Volunteer Coordinator': 'bg-pink-500/15 text-pink-400',
  };

  return (
    <div className="p-5 md:p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-semibold text-white">Team Management</h1>
          <p className="text-sm text-white/40 mt-0.5">Manage {areaName} community team members</p>
        </div>
        <button
          onClick={() => setShowAddMember(true)}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
        >
          <UserPlus className="w-4 h-4" /> Add Member
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-4 h-4 text-emerald-400" />
            <span className="text-2xl font-bold text-white">{teamMembers.length}</span>
          </div>
          <p className="text-xs text-white/40">Team Members</p>
        </div>
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-4 h-4 text-blue-400" />
            <span className="text-2xl font-bold text-white">{teamMembers.filter(m => m.status === 'active').length}</span>
          </div>
          <p className="text-xs text-white/40">Active Now</p>
        </div>
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-4 h-4 text-purple-400" />
            <span className="text-2xl font-bold text-white">1</span>
          </div>
          <p className="text-xs text-white/40">Areas Covered</p>
        </div>
      </div>

      {/* Add Member Modal */}
      {showAddMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowAddMember(false)} />
          <div className="relative bg-[#1a2332] rounded-2xl p-6 w-full max-w-md border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-4">Add Team Member</h3>
            <div className="space-y-3">
              <input placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-500/50" />
              <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none">
                <option value="" className="bg-[#1a2332]">Select Role</option>
                <option value="coordinator" className="bg-[#1a2332]">Community Coordinator</option>
                <option value="events" className="bg-[#1a2332]">Events Manager</option>
                <option value="development" className="bg-[#1a2332]">Development Lead</option>
                <option value="volunteer" className="bg-[#1a2332]">Volunteer Coordinator</option>
              </select>
              <input placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-500/50" />
              <input placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-500/50" />
            </div>
            <div className="flex gap-3 justify-end mt-5">
              <button onClick={() => setShowAddMember(false)} className="text-white/40 hover:text-white text-sm px-4 py-2">Cancel</button>
              <button onClick={() => setShowAddMember(false)} className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm px-4 py-2 rounded-lg font-medium flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add Member
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Team List */}
      <div className="space-y-2">
        {teamMembers.map((member) => (
          <div key={member.id} className="bg-white/[0.02] border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:bg-white/[0.04] transition-colors">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold">
                {member.avatar}
              </div>
              <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-[#0f172a] ${member.status === 'active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-white">{member.name}</p>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${roleColors[member.role] || 'bg-white/10 text-white/50'}`}>
                  {member.role}
                </span>
              </div>
              <div className="flex items-center gap-4 mt-1 text-xs text-white/40">
                <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {member.phone}</span>
                <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {member.email}</span>
              </div>
            </div>
            <button className="text-xs text-emerald-400 hover:text-emerald-300 px-3 py-1.5 rounded-lg hover:bg-emerald-500/10 transition-colors">
              Contact
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
