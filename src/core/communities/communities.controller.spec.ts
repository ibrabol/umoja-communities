import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [CommunitiesService],
    }).compile();

    controller = module.get<CommunitiesController>(CommunitiesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('GET /communities returns all', () => {
    expect(controller.findAll().length).toBeGreaterThan(0);
  });

  it('GET /communities?search filters by name', () => {
    const all = controller.findAll();
    const search = all[0].name.substring(0, 3);
    expect(controller.findAll(search).length).toBeGreaterThan(0);
  });

  it('GET /communities/:id returns one', () => {
    const all = controller.findAll();
    expect(controller.findOne(all[0].id).id).toBe(all[0].id);
  });

  it('GET /communities/:id throws 404 if missing', () => {
    expect(() => controller.findOne('999999')).toThrow(NotFoundException);
  });

  it('POST /communities creates one', () => {
    const created = controller.create({
      name: 'Umoja Farmers',
      description: 'Farmers group',
      type: 'farmers',
    });
    expect(created.name).toBe('Umoja Farmers');
  });
});