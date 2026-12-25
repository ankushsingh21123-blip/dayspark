import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';

// jsdom has no modal top layer. Browser tests cover focus and dismissal.
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; };
}
