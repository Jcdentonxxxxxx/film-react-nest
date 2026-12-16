import { Test } from '@nestjs/testing';
import { FilmsController } from './films.controller';
import { FilmsService } from './films.service';

import { describe, expect, it, beforeEach, jest } from '@jest/globals';

describe('FilmsController', () => {
  let filmsController: FilmsController;
  let filmsService: FilmsService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [FilmsController],
      providers: [FilmsService],
    })
      .overrideProvider(FilmsService)
      .useValue({
        findAll: jest.fn(),
        findSchedule: jest.fn(),
      })
      .compile();

    filmsController = moduleRef.get<FilmsController>(FilmsController);
    filmsService = moduleRef.get<FilmsService>(FilmsService);
  });

  it('.findAll() должен вызвать метод findAll сервиса filmsService', async () => {
    await filmsController.findAll();
    expect(filmsService.findAll).toHaveBeenCalled();
  });

  it('.findSchedule(id) должен вызвать метод findSchedule(id) сервиса filmsService', async () => {
    const id = 'd290f1ee-6c54-4b01-90e6-d701748f0851';
    await filmsController.findSchedule(id);
    expect(filmsService.findSchedule).toHaveBeenCalled();
    expect(filmsService.findSchedule).toHaveBeenCalledWith(id);
  });
});
