import { TskvLogger } from './tskv.logger';
import {
  describe,
  expect,
  it,
  beforeEach,
  jest,
  afterEach,
} from '@jest/globals';

describe('TskvLogger', () => {
  let consoleSpy: ReturnType<typeof jest.spyOn>;
  let logger: TskvLogger;

  beforeEach(() => {
    consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    logger = new TskvLogger();
  });

  afterEach(() => {
    consoleSpy.mockRestore();
  });

  it('маппит уровень log из Nest в info', () => {
    logger.log('Service started', 'AppService');
    const output = consoleSpy.mock.calls[0][0] as string;
    expect(output).toMatch(/^tskv\tlevel=info\t/);
  });

  it('пишет строку в формате tskv', () => {
    logger.log('Service started', 'AppService');

    expect(consoleSpy).toHaveBeenCalledTimes(1);
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringMatching(
        /^tskv\tlevel=info\tcontext=AppService\ttimestamp=.+\tmessage=Service started$/,
      ),
    );
  });

  it('экранирует табы и переносы строк в значении', () => {
    logger.error('Failed:\tline1\nline2');

    const output = consoleSpy.mock.calls[0][0] as string;
    const messagePart = output
      .split('\t')
      .find((p) => p.startsWith('message='));
    expect(messagePart).toBe('message=Failed:\\tline1\\nline2');
  });

  it('error пишет level=error и включает trace', () => {
    logger.error('hello', 'Error: hello\n    to ...', 'UsersService');
    const output = consoleSpy.mock.calls[0][0] as string;

    expect(output).toContain('level=error');
    expect(output).toContain('message=Error: hello');
  });

  it('если контекст не передан — поле пустое', () => {
    logger.warn('nothing wrong');

    const output = consoleSpy.mock.calls[0][0] as string;
    expect(output).toContain('context=');
    expect(output).toMatch(/^tskv\t/);
  });
});
