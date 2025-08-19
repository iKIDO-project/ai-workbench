import { signal } from '@preact/signals';

export const isReleased = signal(false);

export const releaseState = signal({
	releaseNote: '',
	releaseName: '',
	releaseCreator: '',
});
