import { LoggerService, Injectable } from '@nestjs/common';

@Injectable()
export class JsonLogger implements LoggerService {
  private formatMessage(
    level: string,
    message: unknown,
    optionalParams: unknown[],
  ) {
    let context: string | undefined;
    const params = [...optionalParams];
    const lastParam = params[params.length - 1];

    if (params.length > 0 && typeof lastParam === 'string') {
      context = lastParam;
      params.pop();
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

  log(message: unknown, ...optionalParams: unknown[]) {
    console.log(this.formatMessage('log', message, optionalParams));
  }

  error(message: unknown, ...optionalParams: unknown[]) {
    console.log(this.formatMessage('error', message, optionalParams));
  }

  warn(message: unknown, ...optionalParams: unknown[]) {
    console.log(this.formatMessage('warn', message, optionalParams));
  }

  debug?(message: unknown, ...optionalParams: unknown[]) {
    console.log(this.formatMessage('debug', message, optionalParams));
  }

  verbose?(message: unknown, ...optionalParams: unknown[]) {
    console.log(this.formatMessage('verbose', message, optionalParams));
  }

  fatal?(message: unknown, ...optionalParams: unknown[]) {
    console.log(this.formatMessage('fatal', message, optionalParams));
  }
}
