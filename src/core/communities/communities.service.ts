import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community, CreateCommunityDto } from './community.type';

@Injectable()
export class CommunitiesService {
  private readonly communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search || !search.trim()) {
      return this.communities;
    }
    const query = search.trim().toLowerCase();
    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(query),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id "${id}" not found`);
    }
    return community;
  }

  create(dto: CreateCommunityDto): Community {
    const newCommunity: Community = {
      id: randomUUID(),
      name: dto.name,
      description: dto.description,
      type: dto.type,
      createdAt: new Date(),
    };
    this.communities.push(newCommunity);
    return newCommunity;
  }
}
