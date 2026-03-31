export interface Leader {
  id: string;
  name: string;
  title: string;
  areaId: string;
  photo?: string;
  bio: string;
  contact?: {
    phone?: string;
    email?: string;
  };
}

export interface LocalArea {
  id: string;
  name: string;
  regionId: string;
  leader?: Leader;
}

export interface Region {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  localAreas: LocalArea[];
}

export interface AreaFeature {
  id: string;
  nameKey: string;
  icon: string;
  comingSoon: boolean;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  date?: string;
  status?: 'upcoming' | 'ongoing' | 'completed';
}

export interface AreaService {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: { bg: string; icon: string; border: string };
  activities: ActivityItem[];
  comingSoon?: boolean;
}

export type UserRole = 'user' | 'admin' | 'nmconnect_team';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  registeredRegionId: string;
  registeredLocalAreaId?: string;
}
