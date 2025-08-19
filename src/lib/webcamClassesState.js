// @ts-ignore
import { signal } from "@preact/signals";
import { getImageFeatures } from "./teachableMachine";

const videoPlaying = signal(false);

/** @typedef {{
 * 	name: string,
 * 	id: number,
 * 	imagesFeatures: any[],
 * 	isActive: boolean
 * 	outputMediaText: string,
 * 	outputMediaImage: string,
 * 	outputMediaAudio: string
 * }} WebcamClass
 */

/**
 * @type {import('@preact/signals').Signal<WebcamClass[]>}
 */
export const webcamClasses = signal([]);

const ID = signal(1);

function getDefaultProps() {
	return {
		name: `Klasse ${ID.peek()}`,
		id: ID.peek(),
		imagesFeatures: [],
		isActive: true,
		outputMediaText: null,
		outputMediaImage: null,
		outputMediaAudio: null,
	};
}

export function addWebcamClass(initalProps) {
	const newClass = { ...getDefaultProps(), ...initalProps };

	webcamClasses.value = [...webcamClasses.value, newClass];
	ID.value = ID.value + 1;
}

export function updateWebcamClass(className, props) {
	const currentState = webcamClasses.peek();
	const index = findClassIndexByName(className);

	if (index === -1) {
		console.error(`No class with name ${className} found`);
		return;
	}

	currentState[index] = { ...currentState[index], ...props };

	webcamClasses.value = [...currentState];
}

function findClassIndexByName(name) {
	return webcamClasses.value.findIndex((c) => c.name === name);
}

export function removeWebcamClass(name) {
	const index = findClassIndexByName(name);

	if (index === -1) {
		console.error(`No class with name ${name} found`);
		return;
	}

	webcamClasses.value = webcamClasses.value.filter((_, i) => i !== index);
}

export function enableCam(ref) {
	// getUsermedia parameters.
	const constraints = {
		video: true,
		width: 640,
		height: 480,
	};

	// Activate the webcam stream.
	navigator.mediaDevices.getUserMedia(constraints).then((stream) => {
		const el = ref.current;
		el.srcObject = stream;
		el.addEventListener("loadeddata", () => {
			videoPlaying.value = true;
		});
	});
}

export const imageCount = signal(0);
const gatherdData = signal([]);
export const gatherClass = signal(-1);
const gatherTimestamp = signal(0);

/**
 * Purge data and start over. Note this does not dispose of the loaded
 * MobileNet model and MLP head tensors as you will need to reuse
 * them to train a new model.
 **/
export function reset() {
	for (const classData of webcamClasses.value) {
		for (const imgFeature of classData.imagesFeatures) {
			imgFeature.dispose();
		}
		classData.imagesFeatures = [];
	}
}

export function dataGather(ref, className, initalGather = true) {
	if (ref === null) {
		return;
	}

	if (initalGather) {
		gatherdData.value = [];
	}

	if (gatherClass.value === -1) {
		updateWebcamClass(className, { imagesFeatures: gatherdData.value });
		return;
	}

	const now = Date.now();
	if (now - gatherTimestamp.value > 50 || gatherTimestamp.value === 0) {
		const imageFeatures = getImageFeatures(ref);

		gatherdData.value = [...gatherdData.value, imageFeatures];
		imageCount.value += 1;
		gatherTimestamp.value = now;
	}

	window.requestAnimationFrame(() => {
		dataGather(ref, className, false);
	});
}
