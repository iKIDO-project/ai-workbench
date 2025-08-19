// @ts-check
import { signal } from "@preact/signals";
// @ts-ignore
import { getImageFeatures } from "./teachableMachine";

/** @typedef {{
 * 	name: string,
 * 	id: number,
 * 	description: string,
 * 	imagesFeatures: any[],
 * 	images: string[],
 * 	isActive: boolean
 * 	outputMediaText: string,
 * 	outputMediaImage: string,
 * 	outputMediaAudio: string
 * }} TrainingClass
 */

/**
 * @type {import('@preact/signals').Signal<TrainingClass[]>}
 */
export const uploadClasses = signal([]);

// global ID counter
const ID = signal(1);

function getDefaultProps() {
	return {
		name: `Klasse ${ID.peek()}`,
		id: ID.peek(),
		description: "Training Klasse",
		imagesFeatures: [],
		images: [],
		isActive: true,
		outputMediaText: null,
		outputMediaImage: null,
		outputMediaAudio: null,
	};
}

function findClassIndexByName(name) {
	return uploadClasses.value.findIndex((c) => c.name === name);
}

export function updateUploadClass(name, props) {
	const currentState = structuredClone(uploadClasses.peek());

	const index = findClassIndexByName(name);

	if (index === -1) {
		console.error(`No class with name ${name} found`);
		return;
	}

	currentState[index] = { ...currentState[index], ...props };

	uploadClasses.value = currentState;
}

export function addUploadClass(initalProps) {
	const newClass = { ...getDefaultProps(), ...initalProps };

	uploadClasses.value = [...uploadClasses.value, newClass];
	ID.value = ID.value + 1;
}

export function removeUploadClass(name) {
	const index = findClassIndexByName(name);

	if (index === -1) {
		console.error(`No class with name ${name} found`);
		return;
	}

	uploadClasses.value = uploadClasses.value.filter((_, i) => i !== index);
}

export async function generateImagesFeatures() {
	const currentState = uploadClasses.value.filter((c) => c.isActive);

	const processedImages = signal(0);

	// reset images features

	for (const c of currentState) {
		c.imagesFeatures = [];
	}

	for (let i = 0; i < currentState.length; i++) {
		const classData = currentState[i];
		for (const dataUri of classData.images) {
			const imgEl = new Image();
			imgEl.src = dataUri;

			await imgEl.decode();

			const imageFeatures = getImageFeatures(imgEl);
			processedImages.value += 1;
			currentState[i].imagesFeatures = [
				...currentState[i].imagesFeatures,
				imageFeatures,
			];
		}
	}

	uploadClasses.value = [...currentState];
}
