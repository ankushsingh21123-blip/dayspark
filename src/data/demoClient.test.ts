import { DemoClient } from './demoClient';
import { dateKey } from '../domain/schedule';

test('new demo tasks use the calendar day on the device on both sides of midnight', async () => {
  vi.stubGlobal('localStorage', { clear: vi.fn(), getItem: () => null, setItem: vi.fn() });
  vi.useFakeTimers();
  try {
    for (const hour of [0, 23]) {
      const local = new Date(2026, 11, 31, hour, 30);
      vi.setSystemTime(local);
      const snapshot = await new DemoClient().sync();
      expect(snapshot.tasks[0].scheduleDate).toBe(dateKey(local));
    }
  } finally {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  }
});
