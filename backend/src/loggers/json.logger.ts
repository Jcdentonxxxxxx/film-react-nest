import { LoggerService, Injectable } from '@nestjs/common';

@Injectable()
export class JsonLogger implements LoggerService {
  private formatMessage(level: string, message: any, optionalParams: any[]) {
    let context: string | undefined;
    const params = [...optionalParams];

    if (params.length > 0 && typeof params[params.length - 1] === 'string') {
      context = params.pop();
    }

    const formattedMessage =
      message instanceof Error
        ? { message: message.message, stack: message.stack }
        : message;

    const meta = params.map((param) =>
      param instanceof Error
        ? { message: param.message, stack: param.stack }
        : param,
    );

    const logObject = {
      timestamp: new Date().toISOString(),
      level,
      context,
      message: formattedMessage,
      ...(meta.length > 0 && { meta }),
    };

    try {
      return JSON.stringify(logObject);
    } catch {
      return JSON.stringify({
        timestamp: new Date().toISOString(),
        level: 'error',
        message:
          'Failed to serialize log object (circular structure or BigInt)',
      });
    }
  }

  log(message: any, ...optionalParams: any[]) {
    console.log(this.formatMessage('log', message, optionalParams));
  }

  error(message: any, ...optionalParams: any[]) {
    console.error(this.formatMessage('error', message, optionalParams));
  }

  warn(message: any, ...optionalParams: any[]) {
    console.warn(this.formatMessage('warn', message, optionalParams));
  }

  debug?(message: any, ...optionalParams: any[]) {
    console.debug(this.formatMessage('debug', message, optionalParams));
  }

  verbose?(message: any, ...optionalParams: any[]) {
    console.log(this.formatMessage('verbose', message, optionalParams));
  }

  fatal?(message: any, ...optionalParams: any[]) {
    console.error(this.formatMessage('fatal', message, optionalParams));
  }
}
