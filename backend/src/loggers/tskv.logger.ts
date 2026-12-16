import { LoggerService } from '@nestjs/common';

export class TskvLogger implements LoggerService {
  log(message: unknown, context?: string) {
    this.emit('info', message, context);
  }
  error(message: unknown, trace?: string, context?: string) {
    this.emit('error', trace ?? message, context);
  }
  warn(message: unknown, context?: string) {
    this.emit('warn', message, context);
  }
  debug(message: unknown, context?: string) {
    this.emit('debug', message, context);
  }
  verbose(message: unknown, context?: string) {
    this.emit('verbose', message, context);
  }
  fatal(message: unknown, context?: string) {
    this.emit('fatal', message, context);
  }

  private emit(level: string, message: unknown, context?: string) {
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

  private escape(value: unknown): string {
    return String(value)
      .replace(/\\/g, '\\\\')
      .replace(/\t/g, '\\t')
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r');
  }
}
