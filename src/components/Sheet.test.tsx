import { fireEvent, render } from '@testing-library/react';
import { Sheet } from './Sheet';

test('each open sheet has a distinct accessible name and handles cancellation', () => {
  const close = vi.fn();
  const { getByRole } = render(<>
    <Sheet open title="Planner" onClose={vi.fn()}>First</Sheet>
    <Sheet open title="New task" onClose={close}>Second</Sheet>
  </>);
  const first = getByRole('dialog', { name: 'Planner' });
  const second = getByRole('dialog', { name: 'New task' });
  expect(first).toHaveAttribute('open');
  expect(second).toHaveAttribute('open');
  fireEvent(second, new Event('cancel', { cancelable: true }));
  expect(close).toHaveBeenCalledTimes(1);
});
