import { signal } from '@preact/signals';

export const activeClassesType = signal('upload');
export const isTrained = signal(false);

activeClassesType.subscribe(() => {
	isTrained.value = false;
});

export const appState = signal({
	debug: false,
});

export function updateAppState(props) {
	appState.value = { ...appState.value, ...props };
}
