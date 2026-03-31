import type { AreaService } from '../types';

// Platform-wide services available in every area
export const platformServices: AreaService[] = [
  {
    id: 'community-forum',
    title: 'Community Forum',
    description: 'Share ideas, discuss local topics, and engage in meaningful conversations with fellow community members and Team Najeeb Mulla directly.',
    icon: 'MessageSquare',
    color: { bg: 'bg-emerald-500/10', icon: 'text-emerald-400', border: 'border-emerald-500/20' },
    activities: [],
  },
  {
    id: 'book-appointments',
    title: 'Book Appointments',
    description: 'No more waiting in long queues! Schedule one-on-one meetings with Team Najeeb Mulla at your convenience. View available slots and book instantly.',
    icon: 'CalendarCheck',
    color: { bg: 'bg-sky-500/10', icon: 'text-sky-400', border: 'border-sky-500/20' },
    activities: [],
    comingSoon: true,
  },
  {
    id: 'raise-concerns',
    title: 'Raise Concerns',
    description: 'Report issues like street lights not working, garbage collection delays, or potholes. Track the status of your complaints in real-time.',
    icon: 'AlertTriangle',
    color: { bg: 'bg-red-500/10', icon: 'text-red-400', border: 'border-red-500/20' },
    activities: [],
    comingSoon: true,
  },
  {
    id: 'opinion-polls',
    title: 'Opinion Polls',
    description: 'Your opinion matters! Vote on community decisions — from budget priorities to meeting schedules. Make your voice count.',
    icon: 'BarChart3',
    color: { bg: 'bg-purple-500/10', icon: 'text-purple-400', border: 'border-purple-500/20' },
    activities: [],
    comingSoon: true,
  },
  {
    id: 'private-messaging',
    title: 'Private Messaging',
    description: 'Need to discuss something privately? Send direct messages to Team Najeeb Mulla for any personal or sensitive discussion.',
    icon: 'MessageCircle',
    color: { bg: 'bg-indigo-500/10', icon: 'text-indigo-400', border: 'border-indigo-500/20' },
    activities: [],
    comingSoon: true,
  },
  {
    id: 'community-meetings',
    title: 'Community Meetings',
    description: 'View upcoming ward meetings, check agendas, and stay informed about decisions that affect your area.',
    icon: 'Users',
    color: { bg: 'bg-teal-500/10', icon: 'text-teal-400', border: 'border-teal-500/20' },
    activities: [],
    comingSoon: true,
  },
  {
    id: 'area-issues',
    title: 'Area-Specific Issues',
    description: 'Report and upvote location-specific problems in your neighborhood. Issues with more community support get prioritized for faster resolution.',
    icon: 'MapPin',
    color: { bg: 'bg-orange-500/10', icon: 'text-orange-400', border: 'border-orange-500/20' },
    activities: [],
    comingSoon: true,
  },
  {
    id: 'suggestions',
    title: 'Suggestions & Future Plans',
    description: 'Have an idea to improve your community? Submit suggestions directly to Team Najeeb Mulla! Vote to support initiatives you believe in and watch your ideas turn into reality.',
    icon: 'Lightbulb',
    color: { bg: 'bg-yellow-500/10', icon: 'text-yellow-400', border: 'border-yellow-500/20' },
    activities: [],
    comingSoon: true,
  },
];

// Area-specific activities data — keyed by localArea id
export const areaActivities: Record<string, AreaService[]> = {
  // ─── THANE: RABODI ───
  rabodi: [
    {
      id: 'events-rabodi',
      title: 'Community Activities & Events',
      description: 'Stay updated and participate in a wide range of community programs happening in Rabodi.',
      icon: 'Calendar',
      color: { bg: 'bg-pink-500/10', icon: 'text-pink-400', border: 'border-pink-500/20' },
      activities: [
        { id: 'r-cult-1', title: 'Diwali Celebration at Rabodi Ground', description: 'Grand Diwali celebration with cultural performances, rangoli competition, and community feast. Open to all residents of Rabodi.', icon: '🪔', date: 'Nov 2026', status: 'upcoming' },
        { id: 'r-cult-2', title: 'Ganesh Chaturthi Community Pandal', description: 'Community Ganesh pandal setup with eco-friendly idol, daily aarti, and prasad distribution for 10 days.', icon: '🪔', date: 'Sep 2026', status: 'upcoming' },
        { id: 'r-health-1', title: 'Free Health Checkup Camp', description: 'Comprehensive health checkup including BP, sugar, eye test, and dental screening at Rabodi Community Hall. Doctors from Bethany Hospital.', icon: '🏥', date: 'Apr 2026', status: 'upcoming' },
        { id: 'r-health-2', title: 'Blood Donation Drive', description: 'Organized in association with Thane Civil Hospital. Walk-in donors welcome. Refreshments provided. Target: 200 units.', icon: '🩸', date: 'May 2026', status: 'upcoming' },
        { id: 'r-env-1', title: 'Tree Plantation Drive — Green Rabodi', description: '500 saplings to be planted along Rabodi main road and park areas. Saplings and tools provided. Bring your family!', icon: '🌳', date: 'Jun 2026', status: 'upcoming' },
        { id: 'r-child-1', title: 'Summer Camp for Kids', description: 'Two-week summer camp featuring drawing, storytelling, science experiments, and sports. Ages 5–14. Free registration for Rabodi residents.', icon: '👶', date: 'May 2026', status: 'upcoming' },
        { id: 'r-senior-1', title: 'Senior Citizens Health Talk & Picnic', description: 'Health awareness talk by Dr. Patil followed by a day picnic to Yeoor Hills for Rabodi senior citizens (60+).', icon: '👴', date: 'Apr 2026', status: 'upcoming' },
        { id: 'r-edu-1', title: 'Career Guidance Workshop', description: 'Free career counseling for 10th and 12th students. Expert speakers from IIT Bombay and career coaches. Venue: Rabodi School Auditorium.', icon: '🎓', date: 'Mar 2026', status: 'ongoing' },
        { id: 'r-ent-1', title: 'Open-Air Movie Night', description: 'Family-friendly movie screening at Rabodi Garden every Saturday. Popcorn and chai available. Bring your own blankets!', icon: '🎭', date: 'Weekends', status: 'ongoing' },
        { id: 'r-food-1', title: 'Community Iftar & Food Festival', description: 'Annual inter-faith food festival featuring cuisines from all communities. Proceeds go to Rabodi orphanage.', icon: '🍲', date: 'Mar 2026', status: 'upcoming' },
        { id: 'r-well-1', title: 'Morning Yoga Sessions', description: 'Daily yoga at Rabodi Garden, 6:00–7:00 AM. Certified instructor. All ages welcome. Mats provided.', icon: '🧘', date: 'Daily', status: 'ongoing' },
      ],
    },
    {
      id: 'sports-rabodi',
      title: 'Sports Activities',
      description: 'Discover sports events, tournaments, and fitness programs in Rabodi. Promote health and sportsmanship!',
      icon: 'Trophy',
      color: { bg: 'bg-amber-500/10', icon: 'text-amber-400', border: 'border-amber-500/20' },
      activities: [
        { id: 'r-sp-1', title: 'Rabodi Premier Cricket League', description: 'Inter-society T20 cricket tournament at Rabodi Ground. 16 teams, knockout format. Register your team by April 15th. Prizes worth ₹50,000.', icon: '🏏', date: 'Apr 2026', status: 'upcoming' },
        { id: 'r-sp-2', title: 'Football League — Season 3', description: 'Evening football league for youth (16–30). Matches every Tuesday and Thursday at Rabodi Sports Complex.', icon: '⚽', date: 'May–Jul 2026', status: 'upcoming' },
        { id: 'r-sp-3', title: 'Badminton Tournament', description: 'Singles and doubles categories. Indoor courts at Rabodi Community Center. Entry fee: ₹100.', icon: '🏸', date: 'Jun 2026', status: 'upcoming' },
        { id: 'r-sp-4', title: 'Marathon — Run for Rabodi', description: '5K and 10K categories. Route through Rabodi to Thane Lake and back. Medals for all finishers. Registration open.', icon: '🏃', date: 'Jan 2026', status: 'completed' },
      ],
    },
    {
      id: 'infra-rabodi',
      title: 'Infrastructure & Development',
      description: 'Track ongoing and upcoming infrastructure projects in Rabodi. Roads, drainage, public facilities, and civic amenities.',
      icon: 'Building2',
      color: { bg: 'bg-cyan-500/10', icon: 'text-cyan-400', border: 'border-cyan-500/20' },
      activities: [
        { id: 'r-inf-1', title: 'Rabodi Main Road Widening', description: 'Road widening from 2-lane to 4-lane between Rabodi Junction and Railway Station. Expected to reduce congestion by 60%. Budget: ₹4.2 Cr.', icon: '🛤️', date: 'Completion: Dec 2026', status: 'ongoing' },
        { id: 'r-inf-2', title: 'New Drainage System — Phase 2', description: 'Underground stormwater drainage covering Rabodi Sector 3–7. Will eliminate waterlogging during monsoon. Budget: ₹2.8 Cr. 45% complete.', icon: '🏗️', date: '60% complete', status: 'ongoing' },
        { id: 'r-inf-3', title: 'Rabodi Community Park Renovation', description: 'Complete makeover of Rabodi Garden: jogging track, children\'s play area, senior citizens zone, new lighting, and CCTV. Budget: ₹1.5 Cr.', icon: '🏞️', date: 'Starting Jul 2026', status: 'upcoming' },
        { id: 'r-inf-4', title: 'Street Light LED Replacement', description: 'Replacing all sodium vapor lamps with LED lights across Rabodi. 180 lights total. Improved brightness and 50% energy savings. 70% complete.', icon: '💡', date: '70% complete', status: 'ongoing' },
        { id: 'r-inf-5', title: 'Public Toilet Block — Rabodi Market', description: 'New modular toilet facility near Rabodi vegetable market. Separate sections for men and women. Water recycling system included.', icon: '🚻', date: 'Completed Feb 2026', status: 'completed' },
      ],
    },
  ],

  // ─── THANE: VRINDAVAN ───
  vrindavan: [
    {
      id: 'events-vrindavan',
      title: 'Community Activities & Events',
      description: 'Vibrant community programs and cultural celebrations in Vrindavan Society and surrounding areas.',
      icon: 'Calendar',
      color: { bg: 'bg-pink-500/10', icon: 'text-pink-400', border: 'border-pink-500/20' },
      activities: [
        { id: 'v-cult-1', title: 'Navratri Dandiya Nights', description: 'Nine nights of dandiya and garba at Vrindavan Society Grounds. Professional DJ, traditional music, and food stalls. Free entry for residents.', icon: '🪔', date: 'Oct 2026', status: 'upcoming' },
        { id: 'v-cult-2', title: 'Eid Milan & Community Gathering', description: 'Inter-faith Eid celebration with sewaiyyan distribution, cultural performances, and community bonding. Venue: Vrindavan Club House.', icon: '🌙', date: 'Apr 2026', status: 'upcoming' },
        { id: 'v-health-1', title: 'Eye Camp & Spectacle Distribution', description: 'Free eye checkup and spectacle distribution for senior citizens. In association with Lions Club Thane. Registration at Vrindavan office.', icon: '👁️', date: 'May 2026', status: 'upcoming' },
        { id: 'v-health-2', title: 'Dental Camp for Children', description: 'Free dental checkups and fluoride treatment for children under 14. Dr. Mehta\'s Dental Clinic sponsoring. Vrindavan Community Hall.', icon: '🦷', date: 'Jun 2026', status: 'upcoming' },
        { id: 'v-env-1', title: 'Plastic-Free Vrindavan Campaign', description: 'Month-long drive to eliminate single-use plastics. Free cloth bags distribution, awareness rallies, and rewards for participating shops.', icon: '♻️', date: 'Jun 2026', status: 'upcoming' },
        { id: 'v-child-1', title: 'Drawing Competition — "My Dream Vrindavan"', description: 'For children ages 5–15. Categories: Under 8, 8–12, 12–15. Prizes include art kits and books. Venue: Vrindavan Garden.', icon: '🎨', date: 'Apr 2026', status: 'upcoming' },
        { id: 'v-edu-1', title: 'Computer Literacy Program', description: 'Free 4-week basic computer course for homemakers and senior citizens. MS Office, internet, UPI payments. 3 batches, 20 students each.', icon: '💻', date: 'May–Jun 2026', status: 'upcoming' },
        { id: 'v-well-1', title: 'Meditation & Wellness Camp', description: 'Weekend meditation retreat at Vrindavan Garden. Art of Living instructors. Includes Sudarshan Kriya and stress management techniques.', icon: '🧘', date: 'Weekends', status: 'ongoing' },
        { id: 'v-food-1', title: 'Community Kitchen — Annapurna', description: 'Monthly community feast serving 500+ people. Sponsored by Vrindavan residents on rotation. All are welcome.', icon: '🍲', date: 'Last Sunday monthly', status: 'ongoing' },
      ],
    },
    {
      id: 'sports-vrindavan',
      title: 'Sports Activities',
      description: 'Sports and fitness events for Vrindavan residents. Stay active, stay connected!',
      icon: 'Trophy',
      color: { bg: 'bg-amber-500/10', icon: 'text-amber-400', border: 'border-amber-500/20' },
      activities: [
        { id: 'v-sp-1', title: 'Vrindavan Box Cricket Tournament', description: 'Inter-wing box cricket for men and women. 8 teams per category. Finals on Vrindavan Foundation Day. Trophies and cash prizes.', icon: '🏏', date: 'Apr 2026', status: 'upcoming' },
        { id: 'v-sp-2', title: 'Swimming Camp for Kids', description: 'Summer swimming classes at Vrindavan Pool. Certified coaches. Batches: Beginners and Intermediate. Ages 6–16.', icon: '🏊', date: 'May–Jun 2026', status: 'upcoming' },
        { id: 'v-sp-3', title: 'Yoga Challenge — 21 Days', description: 'Join the 21-day yoga challenge! Daily morning sessions 6–7 AM. Complete all 21 days and win a fitness kit. Tracked via NMConnect3.', icon: '🧘', date: 'Jun 2026', status: 'upcoming' },
      ],
    },
    {
      id: 'infra-vrindavan',
      title: 'Infrastructure & Development',
      description: 'Ongoing and planned development projects transforming Vrindavan and surrounding areas.',
      icon: 'Building2',
      color: { bg: 'bg-cyan-500/10', icon: 'text-cyan-400', border: 'border-cyan-500/20' },
      activities: [
        { id: 'v-inf-1', title: 'Society Road Repaving', description: 'Complete resurfacing of internal roads in Vrindavan Society. Smooth asphalt with speed breakers and lane markings. Budget: ₹85 Lakhs.', icon: '🛤️', date: 'Completed Jan 2026', status: 'completed' },
        { id: 'v-inf-2', title: 'Rainwater Harvesting System', description: 'Installation of rainwater harvesting in all Vrindavan buildings. Expected to save 30% water annually. Budget: ₹1.2 Cr. Work in progress.', icon: '💧', date: '40% complete', status: 'ongoing' },
        { id: 'v-inf-3', title: 'Children\'s Playground Upgrade', description: 'New playground equipment, rubber flooring, shade structures, and boundary fencing. Safe play area for ages 3–12.', icon: '🎪', date: 'Starting May 2026', status: 'upcoming' },
        { id: 'v-inf-4', title: 'CCTV Installation — Phase 2', description: '48 additional CCTV cameras covering parking areas, entry/exit points, and garden. 24x7 monitoring room. Budget: ₹32 Lakhs.', icon: '📹', date: '80% complete', status: 'ongoing' },
      ],
    },
  ],

  // ─── THANE: RUSTOMJEE ───
  rustomjee: [
    {
      id: 'events-rustomjee',
      title: 'Community Activities & Events',
      description: 'Engage with your neighbors through exciting cultural, educational, and wellness events in Rustomjee.',
      icon: 'Calendar',
      color: { bg: 'bg-pink-500/10', icon: 'text-pink-400', border: 'border-pink-500/20' },
      activities: [
        { id: 'ru-cult-1', title: 'Diwali Mela & Fireworks Show', description: 'Annual Diwali fair with game stalls, food counters, handicraft market, and grand fireworks at 8 PM. Rustomjee Central Lawn.', icon: '🪔', date: 'Nov 2026', status: 'upcoming' },
        { id: 'ru-cult-2', title: 'Republic Day Cultural Program', description: 'Flag hoisting followed by patriotic performances by school children. Chief guest: Local MLA. Refreshments for all attendees.', icon: '🇮🇳', date: 'Jan 2026', status: 'completed' },
        { id: 'ru-health-1', title: 'Mega Health Camp', description: 'Multi-specialty health camp with 15+ doctors: cardiology, orthopedic, gynecology, pediatrics, and dermatology. Free medicines for diagnosed patients.', icon: '🏥', date: 'Apr 2026', status: 'upcoming' },
        { id: 'ru-env-1', title: 'E-Waste Collection Drive', description: 'Collect and responsibly recycle electronic waste. Drop-off point at Rustomjee Gate 3. Partnered with certified e-waste recycler.', icon: '♻️', date: 'May 2026', status: 'upcoming' },
        { id: 'ru-child-1', title: 'Science Exhibition for Kids', description: 'Young innovators showcase projects. Categories: Environment, Technology, Health. Top 3 win scholarships. Open to all Rustomjee students.', icon: '🔬', date: 'Jun 2026', status: 'upcoming' },
        { id: 'ru-senior-1', title: 'Senior Citizen Musical Evening', description: 'Live ghazal and old Hindi film songs performance. Complimentary dinner. Transportation arranged for mobility-challenged seniors.', icon: '🎵', date: 'Apr 2026', status: 'upcoming' },
        { id: 'ru-edu-1', title: 'Skill Development — Digital Marketing', description: 'Free 6-week digital marketing course for youth (18–30). Learn SEO, social media, content creation. Placement assistance included.', icon: '🎓', date: 'May–Jun 2026', status: 'upcoming' },
        { id: 'ru-ent-1', title: 'Comedy Night — Laughs at Rustomjee', description: 'Stand-up comedy show featuring local and Mumbai comedians. Family-friendly. Rustomjee Amphitheatre. Limited 300 seats.', icon: '😂', date: 'Apr 2026', status: 'upcoming' },
        { id: 'ru-food-1', title: 'Food Donation Drive — Feed the Hungry', description: 'Monthly food collection and distribution to underprivileged communities. Volunteers needed for packing and distribution.', icon: '🍲', date: '1st Sunday monthly', status: 'ongoing' },
        { id: 'ru-well-1', title: 'Fitness Challenge — 30 Days', description: 'Join the 30-day fitness challenge! Daily workout sessions at Rustomjee Gym. Dietitian consultation included. Prizes for top performers.', icon: '💪', date: 'Jun 2026', status: 'upcoming' },
      ],
    },
    {
      id: 'sports-rustomjee',
      title: 'Sports Activities',
      description: 'World-class sports facilities and tournaments at Rustomjee. Something for every age group!',
      icon: 'Trophy',
      color: { bg: 'bg-amber-500/10', icon: 'text-amber-400', border: 'border-amber-500/20' },
      activities: [
        { id: 'ru-sp-1', title: 'Rustomjee Tennis Open', description: 'Annual tennis tournament on Rustomjee courts. Singles & doubles. Categories: Junior, Open, Veterans (45+). Prize pool: ₹1 Lakh.', icon: '🎾', date: 'May 2026', status: 'upcoming' },
        { id: 'ru-sp-2', title: 'Cricket Academy — Summer Batch', description: 'Professional cricket coaching for ages 8–18. Certified BCCI coaches. Morning and evening batches. 3-month program.', icon: '🏏', date: 'Apr–Jun 2026', status: 'upcoming' },
        { id: 'ru-sp-3', title: 'Table Tennis League', description: 'Weekly table tennis league at Rustomjee Club. All skill levels welcome. Ranking system and monthly prizes.', icon: '🏓', date: 'Ongoing', status: 'ongoing' },
        { id: 'ru-sp-4', title: 'Kids Sports Day', description: 'Annual sports day for children: 50m dash, sack race, relay, long jump. Age groups: 4–7, 8–11, 12–15. Medals for all participants.', icon: '🏅', date: 'Apr 2026', status: 'upcoming' },
      ],
    },
    {
      id: 'infra-rustomjee',
      title: 'Infrastructure & Development',
      description: 'Modernizing Rustomjee with state-of-the-art facilities and civic improvements.',
      icon: 'Building2',
      color: { bg: 'bg-cyan-500/10', icon: 'text-cyan-400', border: 'border-cyan-500/20' },
      activities: [
        { id: 'ru-inf-1', title: 'New Clubhouse Extension', description: 'Additional floor with indoor games, co-working space, and party hall. Capacity for 200 people. Budget: ₹3.5 Cr. Foundation work started.', icon: '🏢', date: 'Completion: Mar 2027', status: 'ongoing' },
        { id: 'ru-inf-2', title: 'Solar Panel Installation', description: 'Rooftop solar panels on all Rustomjee buildings. Expected to cover 40% of common area electricity. Budget: ₹2.1 Cr.', icon: '☀️', date: '55% complete', status: 'ongoing' },
        { id: 'ru-inf-3', title: 'Sewage Treatment Plant Upgrade', description: 'Upgrading STP capacity from 2 MLD to 4 MLD. Treated water to be used for gardening, saving 50,000 liters/day. Budget: ₹1.8 Cr.', icon: '💧', date: 'Starting Jun 2026', status: 'upcoming' },
        { id: 'ru-inf-4', title: 'Pedestrian Pathway & Landscaping', description: 'New paved walkway connecting all towers with garden landscaping, sitting areas, and decorative lighting. Budget: ₹95 Lakhs.', icon: '🛤️', date: 'Completed Mar 2026', status: 'completed' },
      ],
    },
  ],

  // ─── THANE: SAKET ───
  saket: [
    {
      id: 'events-saket',
      title: 'Community Activities & Events',
      description: 'Rich cultural and social programs bringing the Saket community together.',
      icon: 'Calendar',
      color: { bg: 'bg-pink-500/10', icon: 'text-pink-400', border: 'border-pink-500/20' },
      activities: [
        { id: 's-cult-1', title: 'Holi Festival Celebration', description: 'Organic colors Holi party at Saket Garden! DJ music, rain dance, and thandai. Separate dry Holi zone for seniors. Free for all residents.', icon: '🎨', date: 'Mar 2026', status: 'completed' },
        { id: 's-cult-2', title: 'Ganesh Chaturthi — Eco Ganesh', description: 'Eco-friendly Ganesh idol made by local artisans. 5-day celebration with daily cultural programs. Immersion in society pond.', icon: '🪔', date: 'Sep 2026', status: 'upcoming' },
        { id: 's-health-1', title: 'Women\'s Health Awareness Camp', description: 'Gynecology, bone density, and breast cancer screening. Female doctors only. Confidential consultations. Saket Community Center.', icon: '🏥', date: 'May 2026', status: 'upcoming' },
        { id: 's-health-2', title: 'Diabetes & Heart Check Camp', description: 'Free HbA1c test, ECG, and cardiology consultation. In association with Jupiter Hospital. For ages 35+. Fasting required for blood tests.', icon: '❤️', date: 'Jun 2026', status: 'upcoming' },
        { id: 's-env-1', title: 'Composting Workshop', description: 'Learn home composting from kitchen waste. Each household gets a free compost bin. Goal: Zero organic waste from Saket by Dec 2026.', icon: '🌱', date: 'Apr 2026', status: 'upcoming' },
        { id: 's-child-1', title: 'Storytelling & Reading Festival', description: 'Weekend reading sessions for children by professional storytellers. Free book distribution. Build a reading habit early!', icon: '📚', date: 'Saturdays', status: 'ongoing' },
        { id: 's-edu-1', title: 'Financial Literacy Workshop', description: 'Learn about mutual funds, tax planning, insurance, and retirement. Experts from ICICI and SBI. Free for all Saket adults.', icon: '💰', date: 'Apr 2026', status: 'upcoming' },
        { id: 's-ent-1', title: 'Musical Night — Sufi & Bollywood', description: 'Live music performance featuring local Sufi and Bollywood singers. Open-air event at Saket Terrace Garden.', icon: '🎵', date: 'May 2026', status: 'upcoming' },
        { id: 's-food-1', title: 'Street Food Festival', description: 'Three-day street food extravaganza featuring cuisines from across India. 25+ stalls. Proceeds to Saket Education Fund.', icon: '🍲', date: 'Apr 2026', status: 'upcoming' },
        { id: 's-well-1', title: 'Zumba & Aerobics Classes', description: 'Evening Zumba and aerobics at Saket Club. Monday, Wednesday, Friday 6–7 PM. Certified instructors. First week free trial.', icon: '💃', date: 'Mon/Wed/Fri', status: 'ongoing' },
      ],
    },
    {
      id: 'sports-saket',
      title: 'Sports Activities',
      description: 'Competitive and recreational sports keeping Saket residents fit and spirited!',
      icon: 'Trophy',
      color: { bg: 'bg-amber-500/10', icon: 'text-amber-400', border: 'border-amber-500/20' },
      activities: [
        { id: 's-sp-1', title: 'Saket Cricket Cup 2026', description: 'Annual cricket tournament. 12 teams from Saket wings. Day-night format under floodlights. Final on Independence Day eve.', icon: '🏏', date: 'Aug 2026', status: 'upcoming' },
        { id: 's-sp-2', title: 'Volleyball Championship', description: 'Evening volleyball tournament at Saket Sports Court. Co-ed teams. 6 players per team. Registration fee: ₹200/team.', icon: '🏐', date: 'May 2026', status: 'upcoming' },
        { id: 's-sp-3', title: 'Morning Walking Group', description: 'Daily walking group at Saket Perimeter Track. 5:30–6:30 AM. Free BP and pulse check every Saturday by Dr. Sharma.', icon: '🚶', date: 'Daily', status: 'ongoing' },
        { id: 's-sp-4', title: 'Chess Tournament for All Ages', description: 'FIDE-rated chess tournament. Categories: Under 12, Under 18, Open, Senior. Cash prizes and certificates. Venue: Saket Library Hall.', icon: '♟️', date: 'Jul 2026', status: 'upcoming' },
      ],
    },
    {
      id: 'infra-saket',
      title: 'Infrastructure & Development',
      description: 'Building a better Saket with modern infrastructure and sustainable development initiatives.',
      icon: 'Building2',
      color: { bg: 'bg-cyan-500/10', icon: 'text-cyan-400', border: 'border-cyan-500/20' },
      activities: [
        { id: 's-inf-1', title: 'Saket Entrance Gate & Security Upgrade', description: 'New automated boom barrier, visitor management system, and guard room. 24x7 CCTV with AI-based number plate recognition. Budget: ₹45 Lakhs.', icon: '🚧', date: 'Completed Feb 2026', status: 'completed' },
        { id: 's-inf-2', title: 'Underground Water Tank Construction', description: 'New 5 lakh-liter underground water tank to ensure 48-hour water backup. Budget: ₹1.5 Cr. Excavation completed.', icon: '💧', date: '35% complete', status: 'ongoing' },
        { id: 's-inf-3', title: 'Garden Beautification & Walking Track', description: 'Upgraded garden with fountain, flower beds, butterfly garden, and 400m rubberized walking track. Budget: ₹72 Lakhs.', icon: '🏞️', date: '90% complete', status: 'ongoing' },
        { id: 's-inf-4', title: 'EV Charging Stations', description: '10 EV charging points across Saket parking areas. Fast charging (30 min) and regular charging options. Pay-per-use via app.', icon: '⚡', date: 'Starting Jul 2026', status: 'upcoming' },
        { id: 's-inf-5', title: 'Community Library & Study Room', description: 'Air-conditioned library with 2000+ books, digital reading corner, and separate quiet study room for students. Wi-Fi enabled.', icon: '📚', date: 'Completed Jan 2026', status: 'completed' },
      ],
    },
  ],
};

// Helper to get services for any local area (merges platform services + area-specific)
export function getAreaServices(localAreaId: string): AreaService[] {
  const areaSpecific = areaActivities[localAreaId] || [];
  // For areas without specific data, show platform services with coming soon
  if (areaSpecific.length === 0) {
    return platformServices;
  }
  return [...areaSpecific, ...platformServices];
}
