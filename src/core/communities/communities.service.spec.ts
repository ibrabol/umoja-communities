import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommunitiesService],
    }).compile();

    service = module.get<CommunitiesService>(CommunitiesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll returns all communities', () => {
    const result = service.findAll();
    expect(result.length).toBeGreaterThan(0);
  });

  it('findAll filters by search', () => {
    const all = service.findAll();
    const search = all[0].name.substring(0, 3);
    const result = service.findAll(search);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].name.toLowerCase()).toContain(search.toLowerCase());
  });

  it('findAll returns empty for no match', () => {
    expect(service.findAll('zzzznotfound')).toEqual([]);
  });

  it('findOne returns one community', () => {
    const all = service.findAll();
    const result = service.findOne(all[0].id);
    expect(result.id).toBe(all[0].id);
  });

  it('findOne throws 404 if missing', () => {
    expect(() => service.findOne('999999')).toThrow(NotFoundException);
  });

  it('create adds a new community', () => {
    const before = service.findAll().length;
    const created = service.create({
      name: 'Umoja Farmers',
      description: 'Farmers group',
      type: 'farmers',
    });
    expect(created.name).toBe('Umoja Farmers');
    expect(created.id).toBeDefined();
    expect(service.findAll().length).toBe(before + 1);
  });
});