export type UserRole = 'student' | 'landlord' | 'agent' | 'admin' | 'finance';

export type LandlordAccountStatus =
  | 'pending_review'
  | 'approved'
  | 'changes_required'
  | 'rejected'
  | 'suspended';

export interface LandlordProfile {
  id: string;
  hostelName: string;
  district: string;
  area: string;
  address?: string | null;
  accountStatus: LandlordAccountStatus;
  reviewReason?: string | null; 
  submittedAt: string;
  reviewedAt?: string | null;
}

export interface User {
  id: string;
  phone: string;
  fullName: string;
  role: UserRole;
  email?: string | null;
  createdAt: string;
  landlordProfile?: LandlordProfile | null; 
}

// Doc §5.2 room statuses.
export type RoomStatus = 'available' | 'reserved' | 'occupied' | 'maintenance' | 'unavailable';

export interface Room {
  id: string;
  label: string; // "A3": unique inside its hostel
  roomType: string;
  capacity: number;
  price: number; // UGX per billingPeriod
  billingPeriod: string; // 'month' | 'semester'
  deposit: number;
  otherCharges?: string | null;
  facilities: string[];
  houseRules?: string | null;
  description: string;
  status: RoomStatus;
  photos: string[]; 
  latestInspectionAt: string | null; 
  property: {
    id: string;
    name: string;
    district: string;
    area: string;
    address?: string | null;
    latitude?: number | null;
    longitude?: number | null;
  };
}

export interface RoomSearchFilters {
  area?: string;
  roomType?: string;
  minPrice?: number;
  maxPrice?: number;
  query?: string;
}

export interface AdminLandlord {
  id: string;
  hostelName: string;
  district: string;
  area: string;
  address?: string | null;
  accountStatus: LandlordAccountStatus;
  reviewReason?: string | null;
  submittedAt: string;
  reviewedAt?: string | null;
  landlordName: string;
  phone: string;
  phoneVerified: boolean;
}

export interface AdminLandlordDetail extends AdminLandlord {
  possibleDuplicates: AdminLandlord[]; // same hostel name in the same area
}

export type AdminDecision = 'approve' | 'reject' | 'request_changes' | 'suspend' | 'reinstate';

export interface AuditEvent {
  id: string;
  actorId: string | null;
  action: string;
  entityType: string;
  entityId: string;
  reason: string | null;
  createdAt: string;
}
export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
  status?: number; 
}

export interface LandlordRoom {
  id: string;
  propertyId: string;
  propertyName: string;
  label: string;
  roomType: string;
  capacity: number;
  price: number;
  billingPeriod: string;
  status: RoomStatus;
  listingStatus: 'draft' | 'published' | 'hidden' | 'suspended';
}
