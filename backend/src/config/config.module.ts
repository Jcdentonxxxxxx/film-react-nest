import { Module, Global } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { configProvider } from './app.config.provider';
import { loggerProvider } from '../loggers/logger.provider';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      expandVariables: true,
    }),
  ],
  providers: [configProvider, loggerProvider],
  exports: [configProvider, loggerProvider],
})
export class ConfigCustomModule {}
