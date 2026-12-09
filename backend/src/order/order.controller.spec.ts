import { Test } from '@nestjs/testing';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';

import { describe, expect, it, beforeEach, jest } from '@jest/globals';

describe('OrderController', () => {
  let orderController: OrderController;
  let orderService: OrderService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [OrderController],
      providers: [OrderService],
    })
      .overrideProvider(OrderService)
      .useValue({
        createOrder: jest.fn(),
      })
      .compile();

    orderController = moduleRef.get<OrderController>(OrderController);
    orderService = moduleRef.get<OrderService>(OrderService);
  });

  it('.createOrder() должен вызвать метод createOrder сервиса OrderService', async () => {
    const orderDataForCreate = {
      tickets: [
        {
          film: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
          session: '5274c89d-f39c-40f9-bea8-f22a22a50c8a',
          row: 2,
          seat: 1,
          price: 350,
          daytime: '2024-06-28T07:00:53.000Z',
        },
      ],
    };
    await orderController.createOrder(orderDataForCreate);
    expect(orderService.createOrder).toHaveBeenCalled();
    expect(orderService.createOrder).toHaveBeenCalledWith(orderDataForCreate);
  });
});
