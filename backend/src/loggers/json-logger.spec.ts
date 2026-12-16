import { JsonLogger } from './json.logger';
import {
  describe,
  expect,
  it,
  beforeEach,
  jest,
  afterEach,
} from '@jest/globals';

describe('JsonLogger', () => {
  let consoleSpy: ReturnType<typeof jest.spyOn>;
  let logger: JsonLogger;

  beforeEach(() => {
    consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    logger = new JsonLogger();
  });

  afterEach(() => {
    consoleSpy.mockRestore();
  });

  it('выводит валидный JSON с ожидаемыми полями', () => {
    logger.log('hello', 'TestContext');

    expect(consoleSpy).toHaveBeenCalledTimes(1);
    const parsed = JSON.parse(consoleSpy.mock.calls[0][0] as string);

    expect(parsed).toEqual({
      level: 'log',
      context: 'TestContext',
      timestamp: expect.any(String),
      message: 'hello',
    });
  });

  it('timestamp — валидная дата ISO', () => {
    logger.log('x');

    const parsed = JSON.parse(consoleSpy.mock.calls[0][0] as string);
    expect(new Date(parsed.timestamp).toISOString()).toBe(parsed.timestamp);
  });

  it('выводит корректный level', () => {
    logger.error('level error');
    const parsedError = JSON.parse(consoleSpy.mock.calls[0][0] as string);
    expect(parsedError.level).toBe('error');

    logger.warn('level warn');
    const parsedWarn = JSON.parse(consoleSpy.mock.calls[1][0] as string);
    expect(parsedWarn.level).toBe('warn');

    logger.debug('level debug');
    const parsedDebug = JSON.parse(consoleSpy.mock.calls[2][0] as string);
    expect(parsedDebug.level).toBe('debug');

    logger.verbose('level verbose');
    const parsedVerbose = JSON.parse(consoleSpy.mock.calls[3][0] as string);
    expect(parsedVerbose.level).toBe('verbose');

    logger.fatal('level fatal');
    const parsedFatal = JSON.parse(consoleSpy.mock.calls[4][0] as string);
    expect(parsedFatal.level).toBe('fatal');
  });
});
