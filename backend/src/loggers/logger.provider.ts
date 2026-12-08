import { LoggerService } from '@nestjs/common';
import { createLogger } from './index';
import { AppConfig } from '../config/app.config.factory';

export const loggerProvider = {
  provide: 'LOGGER',
  useFactory: (config: AppConfig): LoggerService =>
    createLogger(config.logger.format),
  inject: ['CONFIG'],
};
