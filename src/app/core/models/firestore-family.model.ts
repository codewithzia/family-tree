import type { Timestamp } from 'firebase/firestore';

export type PrivacyLevel = 'public' | 'family' | 'private';

export interface PrivacyRule {
  level: PrivacyLevel;
  allowedUserIds?: string[];
}

export interface UserFamilyAccess {
  role: 'owner' | 'admin' | 'editor' | 'viewer';
  grantedAt: Timestamp;
}

export interface UserDoc {
  email: string;
  displayName: string;
  photoUrl?: string;
  familyAccess: Record<string, UserFamilyAccess>;
  defaultFamilyId?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface FamilyShare {
  userId: string;
  role: 'admin' | 'editor' | 'viewer';
  invitedAt: Timestamp;
}

export interface FamilyDoc {
  name: string;
  description?: string;
  ownerId: string;
  public: boolean;
  privacy: PrivacyLevel;
  memberCount: number;
  sharedWith: FamilyShare[];
  rootPersonIds?: string[];
  settings?: {
    allowExternalView?: boolean;
    allowChildrenByUnknownParent?: boolean;
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface PersonDoc {
  familyId: string;
  displayName: string;
  givenName?: string;
  familyName?: string;
  gender?: 'male' | 'female' | 'nonbinary' | 'unknown';
  birthDate?: string;
  deathDate?: string;
  birthPlace?: string;
  deathPlace?: string;
  fatherId?: string;
  motherId?: string;
  spouseIds?: string[];
  childIds?: string[];
  ancestorIds?: string[];
  childCount?: number;
  spouseCount?: number;
  privacy?: PrivacyRule;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface SpouseRelationship {
  familyId: string;
  type: 'spouse';
  personAId: string;
  personBId: string;
  startDate?: string;
  endDate?: string;
  relationshipLabel?: string;
  status?: 'active' | 'divorced' | 'ended' | 'unknown';
  privacy?: PrivacyRule;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface ParentageRelationship {
  familyId: string;
  type: 'parentage';
  childId: string;
  motherId?: string;
  fatherId?: string;
  parentLabels?: {
    mother?: string;
    father?: string;
  };
  privacy?: PrivacyRule;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type RelationshipDoc = SpouseRelationship | ParentageRelationship;
