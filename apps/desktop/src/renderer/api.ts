// The preload's bridge to the host: the renderer's only way out.
import type { SelectaApi } from '../shared/protocol.js';

// A cast rather than `declare global`, which crashes oxlint 1.97's JS plugin host.
export const { selecta } = window as unknown as { selecta: SelectaApi };
