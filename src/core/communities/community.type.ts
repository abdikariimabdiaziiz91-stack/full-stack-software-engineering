export type CommunityType = 'public' | 'private' | 'restricted';

export interface Community {
  id: string;
  name: string;
  description: string;
  type: CommunityType;
  createdAt: Date;
}

export interface CreateCommunityDto {
  name: string;
  description: string;
  type: CommunityType;
}
