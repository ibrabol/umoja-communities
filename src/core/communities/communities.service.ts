import { Injectable, NotFoundException } from '@nestjs/common';
import { Community } from './community.interface';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [
    {
      id: '1',
      name: 'Umoja Youth Group',
      description: 'Youth empowerment and mentorship',
      type: 'youth',
      createdAt: new Date(),
    },
    {
      id: '2',
      name: 'Umoja Women Group',
      description: 'Women savings and support',
      type: 'women',
      createdAt: new Date(),
    },
  ];

  findAll(search?: string): Community[] {
    if (!search) {
      return this.communities;
    }
    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id ${id} not found`);
    }
    return community;
  }

  create(data: { name: string; description: string; type: string }): Community {
    const community: Community = {
      id: Date.now().toString(),
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };
    this.communities.push(community); 
    return community;
  }
}