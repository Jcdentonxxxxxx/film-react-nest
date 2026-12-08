import { LoggerService } from '@nestjs/common';

export class TskvLogger implements LoggerService {
  log(message: any, context?: string) {
    this.emit('info', message, context);
  }
  error(message: any, trace?: string, context?: string) {
    this.emit('error', trace ?? message, context);
  }
  warn(message: any, context?: string) {
    this.emit('warn', message, context);
  }
  debug(message: any, context?: string) {
    this.emit('debug', message, context);
  }
  verbose(message: any, context?: string) {
    this.emit('verbose', message, context);
  }
  fatal(message: any, context?: string) {
    this.emit('fatal', message, context);
  }

  private emit(level: string, message: any, context?: string) {
    console.log(
      [
        'tskv',
        `level=${level}`,
        `context=${context ?? ''}`,
        `timestamp=${new Date().toISOString()}`,
        `message=${this.escape(message instanceof Error ? message.stack : message)}`,
      ].join('\t'),
    );
  }

  private escape(value: any): string {
    return String(value)
      .replace(/\\/g, '\\\\')
      .replace(/\t/g, '\\t')
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r');
  }
}
