import "preact/debug";

import "@unocss/reset/tailwind.css";
import "./style.css";
import "./app.css";

import { useSignal } from "@preact/signals";
import { render } from "preact";
import OutputSelection from "./components/OutputSelection/OutputSelection";
import Predict from "./components/Predict/predict";
import Release from "./components/Release/Release";
import Section from "./components/Section/Section";
import TrainingClasses from "./components/TrainingClasses/TrainingClasses.jsx";
import TrainingModell from "./components/TrainingModell/TrainingModell";
import { isReleased, releaseState } from "./lib/releaseState";
import {
	loadMediaStream,
	loadMobileNetModel,
	loadModifier,
	mbnModel,
	mediaStream,
	modifier,
} from "./lib/teachableMachine";
import { $cn } from "./lib/utils.js";

export function App() {
	const activeSection = useSignal(0);

	const arrowKeyPressed = useSignal(false);
	document.addEventListener("keydown", (event) => {
		if (event.key === "ArrowRight") {
			if (arrowKeyPressed.value) {
				return;
			}
			nextSection();
			arrowKeyPressed.value = true;
		}
		if (event.key === "ArrowLeft") {
			if (arrowKeyPressed.value) {
				return;
			}
			prevSection();
			arrowKeyPressed.value = true;
		}
	});

	document.addEventListener("keyup", (event) => {
		if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
			arrowKeyPressed.value = false;
		}
	});

	function nextSection() {
		if (activeSection.value === 4) {
			return;
		}
		activeSection.value = activeSection.value + 1;
	}

	function prevSection() {
		if (activeSection.value === 0) {
			return;
		}
		activeSection.value = activeSection.value - 1;
	}

	function editModell() {
		isReleased.value = false;
	}

	loadModifier();
	loadMobileNetModel();
	if (!modifier.value.noWebcam) {
		loadMediaStream();
	}
	return (
		<div class="App">
			<header class="header">
				{!isReleased.value && <h1>Entwicklungsoberfläche deines Prototypen</h1>}
				{isReleased.value && (
					<div className="release-view-header">
						<h1>{releaseState.value.releaseName}</h1>
						<button
							type="button"
							class="tmButton return-btn"
							onClick={editModell}
						>
							Modell bearbeiten
						</button>
					</div>
				)}
			</header>
			{(mbnModel.value === null ||
				(mediaStream.value === null && !modifier.value.noWebcam)) && (
				<div className="loading">
					<h2>App wird geladen...</h2>
					<span class="mbn-spinner" />
				</div>
			)}
			{mbnModel.value !== null &&
				(mediaStream.value !== null || modifier.value.noWebcam) && (
					<>
						<main class={$cn("main", isReleased.value && "release-view")}>
							{isReleased.value && (
								<div class="release-data">
									<h2 class="release-creator">
										Ersteller:
										{releaseState.value.releaseCreator}
									</h2>
									<div class="release-note">
										<h3>{releaseState.value.releaseNote}</h3>
									</div>
								</div>
							)}
							<div class="content">
								{!isReleased.value && (
									<>
										<Section
											title="1. Trainingsdaten"
											active={activeSection.value === 0}
										>
											<TrainingClasses />
										</Section>
										<Section
											title="2. Training"
											active={activeSection.value === 1}
										>
											<TrainingModell />
										</Section>
										<Section
											title="3. Ausgabe"
											active={activeSection.value === 2}
										>
											<OutputSelection />
										</Section>
									</>
								)}
								<Section
									title="4. Test"
									active={activeSection.value === 3 || isReleased.value}
								>
									<Predict />
								</Section>

								{!isReleased.value && (
									<Section
										title="5. Freigabe"
										active={activeSection.value === 4}
									>
										<Release />
									</Section>
								)}
							</div>
						</main>
						{!isReleased.value && (
							<div className="controlbar">
								<button
									type="button"
									onClick={prevSection}
									className="prevSection tmButton"
								>
									Zurück
								</button>
								<button
									type="button"
									onClick={nextSection}
									className="nextSection tmButton"
								>
									Weiter
								</button>
							</div>
						)}
					</>
				)}
		</div>
	);
}

render(<App />, document.body);
