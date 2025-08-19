import { useSignal } from "@preact/signals";
import { activeClassesType, appState, isTrained } from "../../lib/appState";
import {
	generateImagesFeatures,
	uploadClasses,
} from "../../lib/uploadClassesState";

import "./TrainingModell.css";
import {
	initCustomModel,
	processedClass,
	trainModel,
} from "../../lib/teachableMachine";
import { $cn } from "../../lib/utils";
import { webcamClasses } from "../../lib/webcamClassesState";

function TrainingModell() {
	const modelLoaded = useSignal(false);
	const loadedClasses = useSignal([]);
	const isTraining = useSignal(false);
	const failedLoading = useSignal(false);

	async function train(type = "upload") {
		isTraining.value = true;

		if (isTrained.value) {
			isTrained.value = false;
			loadedClasses.value = [];
		}

		const classState =
			type === "upload" ? uploadClasses.value : webcamClasses.value;

		await initCustomModel(classState.filter((c) => c.isActive).length);

		if (type === "upload") {
			await generateImagesFeatures();
		}

		await trainModel(type);
		modelLoaded.value = true;
		isTrained.value = true;

		isTraining.value = false;
	}

	processedClass.subscribe((className) => {
		if (className === "") {
			return;
		}

		const set = new Set(loadedClasses.value);
		set.add(className);
		loadedClasses.value = [...set];
	});

	return (
		<div className="training-modell">
			<div className="training-modell-controls">
				<button type="button"
					class="training-button tmButton"
					onClick={() => train(activeClassesType.value)}
				>
					Modell trainieren
				</button>
			</div>
			<div className="training-modell-status">
				{failedLoading.value && (
					<div className="status-notifier">
						<p class="status-text">Fehler beim Laden</p>
						<div class="status-icon">
							<img class="icon" src="./x.svg" alt="" />
						</div>
					</div>
				)}

				{loadedClasses.value.map((c) => (
					<div key={c} className="status-notifier">
						<p class="status-text">{`Klasse ${c} geladen`}</p>
						<div class="status-icon">
							<img class="icon" src="./check.svg" alt="" />
						</div>
					</div>
				))}

				{(isTrained.value || isTraining.value) && !failedLoading.value && (
					<div className="status-notifier">
						<p
							class={$cn(isTrained.value && "is-trained", "status-text")}
						>{`Modell ${!isTrained.value ? "wartet" : "bereit"}`}</p>
						<div class="status-icon">
							{isTraining.value && (
								<img class="icon" src="./loading.svg" alt="" />
							)}
							{isTrained.value && !isTraining.value && (
								<img class="icon" src="./check.svg" alt="" />
							)}
						</div>
					</div>
				)}
				{appState.value.debug && (
					<div class="debug-augemented-img" id="debug-augemented-img" />
				)}
			</div>
		</div>
	);
}

export default TrainingModell;
