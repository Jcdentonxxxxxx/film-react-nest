import { DevLogger } from './dev.logger';

import {
  describe,
  expect,
  it,
  beforeEach,
  jest,
  afterEach,
} from '@jest/globals';

describe('DevLogger', () => {
  let writeSpy: ReturnType<typeof jest.spyOn>;
  let stderrSpy: ReturnType<typeof jest.spyOn>;
  let logger: DevLogger;

  beforeEach(() => {
    writeSpy = jest
      .spyOn(process.stdout, 'write')
      .mockImplementation(() => true);
    stderrSpy = jest
      .spyOn(process.stderr, 'write')
      .mockImplementation(() => true);
    logger = new DevLogger('DevLogger');
  });

  afterEach(() => {
    writeSpy.mockRestore();
    stderrSpy.mockRestore();
  });

  it('выводит человекочитаемую строку с сообщением', () => {
    logger.log('app started');
    const output = writeSpy.mock.calls.map((call) => String(call[0])).join('');
    expect(output).toContain('app started');
    expect(output).toContain('DevLogger');
  });

  it('error выводит stack trace, если он передан', () => {
    logger.error('helloerror', 'Error: helloerror\n    at someFile.ts:1:1');

    const output = stderrSpy.mock.calls.map((call) => String(call[0])).join('');
    expect(output).toContain('helloerror');
    expect(output).toContain('at someFile.ts');
  });
});
