// Mock data for dashboard sections — keyed by localAreaId

export interface ForumPost {
  id: string;
  author: string;
  authorInitials: string;
  title: string;
  content: string;
  date: string;
  pinned?: boolean;
  replies: number;
  likes: number;
  category: string;
}

export interface Appointment {
  id: string;
  date: string;
  time: string;
  with: string;
  topic: string;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  location: string;
}

export interface AppointmentSlot {
  id: string;
  date: string;
  time: string;
  available: boolean;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  icon: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  attendees?: number;
}

export interface Concern {
  id: string;
  title: string;
  description: string;
  location: string;
  date: string;
  status: 'open' | 'in_progress' | 'resolved';
  category: string;
  upvotes: number;
  userVoted?: boolean;
}

export interface Poll {
  id: string;
  question: string;
  options: { id: string; text: string; votes: number }[];
  totalVotes: number;
  endDate: string;
  status: 'active' | 'ended';
  userVoted?: string | null;
}

export interface Message {
  id: string;
  from: string;
  fromInitials: string;
  preview: string;
  date: string;
  unread: boolean;
  messages: { sender: string; text: string; time: string }[];
}

export interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  agenda: string[];
  status: 'upcoming' | 'completed';
  attendees: number;
}

export interface AreaIssue {
  id: string;
  title: string;
  description: string;
  location: string;
  category: string;
  date: string;
  status: 'reported' | 'acknowledged' | 'in_progress' | 'resolved';
  upvotes: number;
  userVoted?: boolean;
}

export interface DevProject {
  id: string;
  title: string;
  description: string;
  location: string;
  budget: string;
  progress: number;
  startDate: string;
  expectedCompletion: string;
  status: 'planning' | 'in_progress' | 'completed';
  contractor?: string;
}

export interface Suggestion {
  id: string;
  title: string;
  description: string;
  author: string;
  authorInitials: string;
  date: string;
  votes: number;
  status: 'submitted' | 'under_review' | 'approved' | 'implemented';
  userVoted?: boolean;
}

export interface DashboardData {
  forumPosts: ForumPost[];
  appointments: Appointment[];
  appointmentSlots: AppointmentSlot[];
  activities: Activity[];
  concerns: Concern[];
  polls: Poll[];
  messages: Message[];
  meetings: Meeting[];
  areaIssues: AreaIssue[];
  devProjects: DevProject[];
  suggestions: Suggestion[];
}

function generateForumPosts(area: string): ForumPost[] {
  return [
    { id: 'f1', author: 'Mr. Najeeb Mulla', authorInitials: 'NM', title: `New Garden Development near ${area}`, content: `We are planning a beautiful community garden in ${area}. This will include walking paths, sitting areas, and a children\'s play zone. Share your thoughts and suggestions below!`, date: '18 Mar 2026', pinned: true, replies: 24, likes: 47, category: 'Development' },
    { id: 'f2', author: 'Amit Patil', authorInitials: 'AP', title: `Water Supply Issue in ${area}`, content: `Residents of Block C have been facing irregular water supply for the past week. The timing has shifted from 6-8 AM to random intervals. Need urgent attention.`, date: '17 Mar 2026', replies: 15, likes: 32, category: 'Concern' },
    { id: 'f3', author: 'Priya Deshmukh', authorInitials: 'PD', title: 'Community Cleanup Drive - Volunteers Needed', content: `Planning a weekend cleanup drive covering the main road and garden area. We need 30+ volunteers. Gloves and bags will be provided. Refreshments included!`, date: '16 Mar 2026', replies: 8, likes: 19, category: 'Activity' },
    { id: 'f4', author: 'Raheel Mirza', authorInitials: 'RM', title: 'Suggestion: Speed Breakers on Internal Roads', content: `Vehicles are speeding through internal society roads. Requesting speed breakers near the children's play area and near Gate 2 entrance for safety.`, date: '15 Mar 2026', replies: 12, likes: 41, category: 'Suggestion' },
    { id: 'f5', author: 'Sneha Kulkarni', authorInitials: 'SK', title: `Yoga Classes Timing Change Request`, content: `Can we shift the morning yoga class from 6 AM to 6:30 AM? Many working professionals find it difficult to attend at 6 AM. Please vote below.`, date: '14 Mar 2026', replies: 20, likes: 28, category: 'General' },
    { id: 'f6', author: 'Farhan Sheikh', authorInitials: 'FS', title: 'Cricket Tournament Registration Open', content: `Annual inter-society cricket tournament registrations are now open! Teams of 11 players. Entry fee ₹500 per team. Last date: 25th March.`, date: '13 Mar 2026', replies: 6, likes: 15, category: 'Sports' },
  ];
}

function generateAppointments(area: string): Appointment[] {
  return [
    { id: 'a1', date: '20 Mar 2026', time: '10:00 AM', with: 'Mr. Najeeb Mulla', topic: 'Water supply issue discussion', status: 'confirmed', location: `NMConnect Office, ${area}` },
    { id: 'a2', date: '22 Mar 2026', time: '11:30 AM', with: 'Team Najeeb Mulla', topic: 'Society maintenance review', status: 'pending', location: `Community Hall, ${area}` },
    { id: 'a3', date: '15 Mar 2026', time: '09:00 AM', with: 'Mr. Najeeb Mulla', topic: 'Road widening project feedback', status: 'completed', location: `NMConnect Office, ${area}` },
  ];
}

function generateSlots(): AppointmentSlot[] {
  return [
    { id: 's1', date: '24 Mar 2026', time: '10:00 AM', available: true },
    { id: 's2', date: '24 Mar 2026', time: '10:30 AM', available: true },
    { id: 's3', date: '24 Mar 2026', time: '11:00 AM', available: false },
    { id: 's4', date: '24 Mar 2026', time: '11:30 AM', available: true },
    { id: 's5', date: '24 Mar 2026', time: '02:00 PM', available: true },
    { id: 's6', date: '24 Mar 2026', time: '02:30 PM', available: false },
    { id: 's7', date: '24 Mar 2026', time: '03:00 PM', available: true },
    { id: 's8', date: '25 Mar 2026', time: '10:00 AM', available: true },
    { id: 's9', date: '25 Mar 2026', time: '10:30 AM', available: true },
    { id: 's10', date: '25 Mar 2026', time: '11:00 AM', available: true },
    { id: 's11', date: '26 Mar 2026', time: '10:00 AM', available: true },
    { id: 's12', date: '26 Mar 2026', time: '03:00 PM', available: true },
  ];
}

function generateActivities(area: string): Activity[] {
  return [
    { id: 'ac1', title: 'Diwali Cultural Program', description: `Grand Diwali celebration with cultural performances, rangoli competition, and community feast at ${area}.`, date: '25 Nov 2026', time: '18:00', location: `${area} Club House`, category: 'Cultural', icon: '🪔', status: 'upcoming', attendees: 120 },
    { id: 'ac2', title: 'Health Camp - Free Checkup', description: `Comprehensive health checkup including BP, sugar, eye test, and dental screening. Doctors from leading hospitals.`, date: '22 Apr 2026', time: '09:00', location: `Jupiter Hospital Ground, ${area}`, category: 'Health', icon: '🏥', status: 'upcoming', attendees: 85 },
    { id: 'ac3', title: 'Tree Plantation Drive', description: `Community tree plantation drive. 500 saplings to be planted along roads and parks. Saplings and tools provided.`, date: '15 Jun 2026', time: '07:00', location: `Upvan Lake Garden, ${area}`, category: 'Environment', icon: '🌳', status: 'upcoming', attendees: 60 },
    { id: 'ac4', title: 'Blood Donation Camp', description: `In association with Thane Civil Hospital. Walk-in donors welcome. Refreshments provided. Target: 200 units.`, date: '10 May 2026', time: '08:00', location: `Community Hall, ${area}`, category: 'Health', icon: '🩸', status: 'upcoming', attendees: 45 },
    { id: 'ac5', title: 'Career Guidance Workshop', description: `Free career counseling for 10th and 12th students. Expert speakers and career coaches.`, date: '05 Apr 2026', time: '10:00', location: `School Auditorium, ${area}`, category: 'Education', icon: '🎓', status: 'ongoing', attendees: 90 },
    { id: 'ac6', title: 'Morning Yoga Sessions', description: `Daily yoga at the garden. Certified instructor. All ages welcome. Mats provided.`, date: 'Daily', time: '06:00', location: `${area} Garden`, category: 'Wellness', icon: '🧘', status: 'ongoing', attendees: 35 },
    { id: 'ac7', title: 'Republic Day Celebration', description: `Flag hoisting followed by patriotic performances by school children. Refreshments for all.`, date: '26 Jan 2026', time: '08:00', location: `Central Ground, ${area}`, category: 'Cultural', icon: '🇮🇳', status: 'completed', attendees: 200 },
    { id: 'ac8', title: 'Navratri Dandiya Nights', description: `Nine nights of dandiya and garba. Professional DJ, traditional music, and food stalls.`, date: 'Oct 2026', time: '19:00', location: `${area} Grounds`, category: 'Cultural', icon: '💃', status: 'upcoming', attendees: 300 },
  ];
}

function generateConcerns(area: string): Concern[] {
  return [
    { id: 'c1', title: 'Street Light Not Working', description: `Street light near Block B main entrance has been off for 3 days. Very dark and unsafe at night.`, location: `${area}, Block B Entrance`, date: '15 Mar 2026', status: 'in_progress', category: 'Infrastructure', upvotes: 23, userVoted: false },
    { id: 'c2', title: 'Garbage Collection Delayed', description: `Garbage hasn't been collected for 2 days in Sector 3. The bins are overflowing and causing hygiene issues.`, location: `${area}, Sector 3`, date: '18 Mar 2026', status: 'open', category: 'Sanitation', upvotes: 45, userVoted: false },
    { id: 'c3', title: 'Pothole on Main Road', description: `Large pothole near the market area. Multiple two-wheeler accidents reported. Urgent repair needed.`, location: `${area}, Main Road`, date: '10 Mar 2026', status: 'resolved', category: 'Roads', upvotes: 67, userVoted: true },
    { id: 'c4', title: 'Water Leakage from Pipeline', description: `Continuous water leakage from the main pipeline near Gate 1. Wasting thousands of liters daily.`, location: `${area}, Gate 1`, date: '12 Mar 2026', status: 'in_progress', category: 'Water', upvotes: 38, userVoted: false },
    { id: 'c5', title: 'Stray Dog Menace', description: `Aggressive stray dogs near children's play area. Multiple incidents reported. Need animal control intervention.`, location: `${area}, Play Area`, date: '16 Mar 2026', status: 'open', category: 'Safety', upvotes: 52, userVoted: false },
  ];
}

function generatePolls(): Poll[] {
  return [
    { id: 'p1', question: "What should be the priority for next year's budget?", options: [{ id: 'o1', text: 'Road repairs', votes: 45 }, { id: 'o2', text: 'Garden development', votes: 32 }, { id: 'o3', text: 'Security upgrades', votes: 38 }, { id: 'o4', text: 'Water infrastructure', votes: 21 }], totalVotes: 136, endDate: '31 Mar 2026', status: 'active', userVoted: null },
    { id: 'p2', question: 'Best day for weekly community meetings?', options: [{ id: 'o5', text: 'Saturday morning', votes: 58 }, { id: 'o6', text: 'Saturday evening', votes: 42 }, { id: 'o7', text: 'Sunday morning', votes: 63 }], totalVotes: 163, endDate: '25 Mar 2026', status: 'active', userVoted: null },
    { id: 'p3', question: 'Should we organize a community New Year celebration?', options: [{ id: 'o8', text: 'Yes, grand celebration', votes: 120 }, { id: 'o9', text: 'Yes, but budget-friendly', votes: 85 }, { id: 'o10', text: 'No, save the funds', votes: 15 }], totalVotes: 220, endDate: '15 Mar 2026', status: 'ended', userVoted: 'o8' },
    { id: 'p4', question: 'Preferred timing for health camps?', options: [{ id: 'o11', text: 'Weekday morning (8-12)', votes: 30 }, { id: 'o12', text: 'Weekend morning (8-12)', votes: 78 }, { id: 'o13', text: 'Weekend full day', votes: 45 }], totalVotes: 153, endDate: '28 Mar 2026', status: 'active', userVoted: null },
  ];
}

function generateMessages(): Message[] {
  return [
    { id: 'm1', from: 'Mr. Najeeb Mulla', fromInitials: 'NM', preview: 'Thank you for raising the water issue. We have escalated it to TMC...', date: '18 Mar 2026', unread: true, messages: [
      { sender: 'You', text: 'Sir, the water supply in Block C has been irregular for a week now. Residents are struggling.', time: '10:00 AM' },
      { sender: 'Mr. Najeeb Mulla', text: 'Thank you for raising the water issue. We have escalated it to TMC and they have assured resolution within 48 hours. I am personally following up.', time: '11:30 AM' },
      { sender: 'You', text: 'Thank you sir. We really appreciate the quick response.', time: '11:45 AM' },
      { sender: 'Mr. Najeeb Mulla', text: 'That\'s what NMConnect3 is for! Please update me if the issue persists after 48 hours.', time: '12:00 PM' },
    ]},
    { id: 'm2', from: 'Team NMConnect3', fromInitials: 'NC', preview: 'Your appointment for March 20th has been confirmed...', date: '17 Mar 2026', unread: true, messages: [
      { sender: 'Team NMConnect3', text: 'Your appointment for March 20th at 10:00 AM has been confirmed. Topic: Water supply issue discussion. Location: NMConnect Office.', time: '09:00 AM' },
      { sender: 'You', text: 'Thank you. I will be there on time.', time: '09:15 AM' },
    ]},
    { id: 'm3', from: 'Admin Office', fromInitials: 'AO', preview: 'The maintenance charges for Q1 2026 are due by March 31st...', date: '15 Mar 2026', unread: false, messages: [
      { sender: 'Admin Office', text: 'The maintenance charges for Q1 2026 are due by March 31st. Amount: ₹4,500. Payment can be made online or at the office.', time: '10:00 AM' },
      { sender: 'You', text: 'Can I pay via UPI?', time: '10:30 AM' },
      { sender: 'Admin Office', text: 'Yes! UPI payments are accepted. Please use the QR code displayed at the office or scan from the NMConnect3 app (coming soon).', time: '11:00 AM' },
    ]},
  ];
}

function generateMeetings(area: string): Meeting[] {
  return [
    { id: 'mt1', title: 'Monthly Ward Meeting', date: '25 Mar 2026', time: '6:00 PM', location: `Community Hall, ${area}`, agenda: ['Water supply improvement plan', 'Road widening project update', 'Budget allocation Q2 2026', 'Open discussion - resident concerns'], status: 'upcoming', attendees: 45 },
    { id: 'mt2', title: 'Development Review Meeting', date: '28 Mar 2026', time: '10:00 AM', location: `NMConnect Office, ${area}`, agenda: ['Infrastructure project progress review', 'New project proposals', 'Contractor performance evaluation', 'Timeline adjustments'], status: 'upcoming', attendees: 20 },
    { id: 'mt3', title: 'Community Safety Discussion', date: '01 Apr 2026', time: '5:00 PM', location: `${area} Club House`, agenda: ['CCTV coverage review', 'Security personnel deployment', 'Street lighting audit', 'Emergency response plan'], status: 'upcoming', attendees: 35 },
    { id: 'mt4', title: 'Budget Planning Meeting - FY 2026-27', date: '10 Mar 2026', time: '10:00 AM', location: `NMConnect Office, ${area}`, agenda: ['Previous year expenditure review', 'Infrastructure budget allocation', 'Community events budget', 'Reserve fund discussion'], status: 'completed', attendees: 28 },
  ];
}

function generateAreaIssues(area: string): AreaIssue[] {
  return [
    { id: 'ai1', title: 'Broken Footpath near Market', description: `Multiple tiles are broken on the footpath near the vegetable market. Senior citizens are at risk of tripping.`, location: `${area} Market Road`, category: 'Infrastructure', date: '16 Mar 2026', status: 'acknowledged', upvotes: 34, userVoted: false },
    { id: 'ai2', title: 'Overflowing Drainage', description: `Drainage near Block D is overflowing during rain. Dirty water enters ground floor flats. Needs immediate cleaning.`, location: `${area}, Block D`, category: 'Drainage', date: '14 Mar 2026', status: 'in_progress', upvotes: 56, userVoted: true },
    { id: 'ai3', title: 'Parking Violations on Main Road', description: `Illegal parking on both sides of the main road causing traffic jams during peak hours. Need enforcement.`, location: `${area} Main Road`, category: 'Traffic', date: '18 Mar 2026', status: 'reported', upvotes: 42, userVoted: false },
    { id: 'ai4', title: 'Noise from Construction Site', description: `Construction work continuing past 10 PM in violation of rules. Disturbing residents sleep. Multiple complaints filed.`, location: `${area}, Near Gate 3`, category: 'Noise', date: '12 Mar 2026', status: 'resolved', upvotes: 28, userVoted: false },
    { id: 'ai5', title: 'Mosquito Breeding in Open Plot', description: `Stagnant water in the vacant plot near Block A has become a mosquito breeding ground. Dengue risk.`, location: `${area}, Block A`, category: 'Health Hazard', date: '17 Mar 2026', status: 'acknowledged', upvotes: 61, userVoted: false },
  ];
}

function generateDevProjects(area: string): DevProject[] {
  return [
    { id: 'd1', title: `${area} Road Widening Project`, description: `Widening main road from 2-lane to 4-lane. Includes new footpaths, drainage, and street lighting.`, location: `${area} Main Road`, budget: '₹4.2 Crore', progress: 48, startDate: 'Jan 2026', expectedCompletion: 'Dec 2026', status: 'in_progress', contractor: 'ABC Infrastructure Pvt. Ltd.' },
    { id: 'd2', title: 'Underground Drainage System', description: `New stormwater drainage system covering Sectors 3-7. Will eliminate monsoon waterlogging.`, location: `${area}`, budget: '₹2.8 Crore', progress: 92, startDate: 'Jun 2025', expectedCompletion: 'Mar 2026', status: 'in_progress', contractor: 'TMC Works Dept.' },
    { id: 'd3', title: 'Community Park Renovation', description: `Complete makeover: jogging track, children's play area, senior citizens zone, new lighting, and CCTV.`, location: `${area} Garden`, budget: '₹1.5 Crore', progress: 15, startDate: 'Apr 2026', expectedCompletion: 'Oct 2026', status: 'planning' },
    { id: 'd4', title: 'LED Street Light Replacement', description: `Replacing all sodium vapor lamps with energy-efficient LED lights. Improved brightness and 50% energy savings.`, location: `All of ${area}`, budget: '₹65 Lakhs', progress: 70, startDate: 'Nov 2025', expectedCompletion: 'Apr 2026', status: 'in_progress', contractor: 'Philips Lighting India' },
    { id: 'd5', title: 'Public Toilet Block', description: `New modular toilet facility near market area. Separate sections for men and women. Water recycling system.`, location: `${area} Market`, budget: '₹28 Lakhs', progress: 100, startDate: 'Oct 2025', expectedCompletion: 'Feb 2026', status: 'completed', contractor: 'Green Solutions' },
  ];
}

function generateSuggestions(area: string): Suggestion[] {
  return [
    { id: 'sg1', title: 'Install EV Charging Stations', description: `With increasing EV adoption, we need at least 5 charging points in ${area} parking areas. This will also increase property value.`, author: 'Raheel Mirza', authorInitials: 'RM', date: '18 Mar 2026', votes: 89, status: 'approved', userVoted: true },
    { id: 'sg2', title: 'Community Library & Study Room', description: `A well-stocked library with a quiet study room for students. Include Wi-Fi, AC, and digital reading corner.`, author: 'Priya Deshmukh', authorInitials: 'PD', date: '15 Mar 2026', votes: 124, status: 'implemented', userVoted: false },
    { id: 'sg3', title: 'Weekend Organic Market', description: `A weekly Saturday organic market where local farmers can sell directly to residents. Fresh veggies, fruits, and dairy.`, author: 'Sneha Kulkarni', authorInitials: 'SK', date: '16 Mar 2026', votes: 67, status: 'under_review', userVoted: false },
    { id: 'sg4', title: 'Pet-Friendly Zone in Garden', description: `Dedicated area in the garden for pet owners. Include agility equipment, waste stations, and a small pond.`, author: 'Amit Patil', authorInitials: 'AP', date: '14 Mar 2026', votes: 45, status: 'submitted', userVoted: false },
    { id: 'sg5', title: 'Rainwater Harvesting for All Buildings', description: `Mandate rainwater harvesting in all buildings. Can save 30% water annually and reduce dependency on tankers.`, author: 'Farhan Sheikh', authorInitials: 'FS', date: '12 Mar 2026', votes: 98, status: 'approved', userVoted: false },
    { id: 'sg6', title: 'Community Solar Power Project', description: `Install rooftop solar panels on community buildings. Savings can fund more community programs.`, author: 'Dr. Sanjay Mehta', authorInitials: 'SM', date: '10 Mar 2026', votes: 76, status: 'under_review', userVoted: false },
  ];
}

export function getDashboardData(areaName: string): DashboardData {
  return {
    forumPosts: generateForumPosts(areaName),
    appointments: generateAppointments(areaName),
    appointmentSlots: generateSlots(),
    activities: generateActivities(areaName),
    concerns: generateConcerns(areaName),
    polls: generatePolls(),
    messages: generateMessages(),
    meetings: generateMeetings(areaName),
    areaIssues: generateAreaIssues(areaName),
    devProjects: generateDevProjects(areaName),
    suggestions: generateSuggestions(areaName),
  };
}
