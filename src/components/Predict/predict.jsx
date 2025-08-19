import "./predict.css";

import { useSignal } from "@preact/signals";
import { useEffect, useRef } from "preact/hooks";
import { activeClassesType, isTrained } from "../../lib/appState";
import { isReleased } from "../../lib/releaseState";
import {
	isPridicting,
	mediaStream,
	modifier,
	predictionResult,
	predictUpload,
	predictWebcam,
} from "../../lib/teachableMachine";
import { uploadClasses } from "../../lib/uploadClassesState";
import { $cn } from "../../lib/utils";
import { webcamClasses } from "../../lib/webcamClassesState";

function Predict() {
	const dataURI = useSignal("");
	const webcamElement = useRef();
	const isReleaseView = useSignal(false);
	const inputType = useSignal("upload");
	const activeClasses = useSignal([]);

	isReleased.subscribe((state) => {
		if (state === true && state !== isReleaseView.value) {
			dataURI.value = "";

			isReleaseView.value = true;
			return;
		}

		isReleaseView.value = state;
	});

	function onChangeHandler(event) {
		const file = event.target.files[0];
		const reader = new FileReader();
		reader.onload = (event) => {
			/** @type {string} */
			// @ts-ignore
			const result = event.target.result;
			// @ts-ignore
			dataURI.value = result;
			const imgEl = document.createElement("img");

			imgEl.src = result;

			imgEl.onload = async () => {
				predictUpload(imgEl);
			};
		};

		if (!file) {
			return;
		}

		reader.readAsDataURL(file);
	}

	useEffect(() => {
		if (webcamElement.current) {
			webcamElement.current.srcObject = mediaStream.value;
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [webcamElement, inputType, isTrained.value]);

	activeClassesType.subscribe((state) => {
		const classState =
			state === "upload" ? uploadClasses.peek() : webcamClasses.peek();
		activeClasses.value = classState.filter((c) => c.isActive);
	});

	function handleInputTypeChange(event) {
		const newInputType = event.target.value;

		isPridicting.value = false;
		inputType.value = newInputType;
	}

	return (
		<div class="predict">
			{!isTrained.value && (
				<h3 class="predict-not-trained">
					Bevor du deine Machine testen kannst, musst du sie trainieren.
				</h3>
			)}

			{isTrained.value && (
				<>
					<div className="predict-image">
						<div class="input-selection-medium">
							<div class="selection-inputs">
								<label
									class={$cn(
										"input-selection-label",
										inputType.value === "upload" && "active",
									)}
									htmlFor="predict-input-upload"
								>
									Upload
								</label>
								<input
									class="input-selection-input"
									onChange={handleInputTypeChange}
									type="radio"
									value="upload"
									name="input-type"
									id="predict-input-upload"
								/>
							</div>
							{!modifier.value.noWebcam && (
								<div class="selection-inputs">
									<label
										class={$cn(
											"input-selection-label",
											inputType.value === "webcam" && "active",
										)}
										htmlFor="predict-input-webcam"
									>
										Webcam
									</label>
									<input
										class="input-selection-input"
										onChange={handleInputTypeChange}
										type="radio"
										value="webcam"
										name="input-type"
										id="predict-input-webcam"
									/>
								</div>
							)}
						</div>

						<div
							class={$cn(
								"predict-image-wrapper",
								inputType.value !== "upload" && "hidden",
							)}
						>
							<div class="predict-image-upload">
								<input
									id="predict-image-input"
									class="predict-image-input"
									type="file"
									accept="image/*"
									onChange={onChangeHandler}
								/>
								<label
									htmlFor="predict-image-input"
									class="predict-image-input-label"
								>
									<div class="predict-image-upload-text">
										{!dataURI.value ? "Bild hochladen" : "neues Bild hochladen"}
									</div>
									<div class="upload-icon">
										<img class="icon" src="./image-up.svg" alt="" />
									</div>
								</label>
							</div>
							{dataURI.value !== "" && (
								<div className="predict-img-wrapper">
									<img
										class="predict-test-image"
										id="predict-test-image"
										src={dataURI.value}
										alt=""
									/>
								</div>
							)}
						</div>

						<div
							class={$cn(
								"predict-image-wrapper",
								inputType.value !== "webcam" && "hidden",
							)}
						>
							<div class="webcam-wrapper">
								<video
									class="predict-webcam-video"
									ref={webcamElement}
									playsInline
									autoPlay
									muted
								/>
							</div>

							<div>
								<button type="button"
									class="tmButton predict-button"
									onClick={() => {
										isPridicting.value = !isPridicting.value;
										predictWebcam(webcamElement.current);
									}}
								>
									{isPridicting.value ? "Prüfung stoppen" : "Prüfung starten"}
								</button>
							</div>
						</div>
					</div>

					<div class="prediction">
						{predictionResult.value.length > 0 && isReleased.value && (
							<p class="prediction-text">
								Klasse: <b>{`${predictionResult.value[0].name}`}</b>
							</p>
						)}

						{!isReleased.value && (
							<div class="prediction-progress-bars">
								{activeClasses.value.map((p, i) => (
									<div key={i} class="progress-bar-class">
										<div class="progress-bar-class-name">{p.name}</div>
										<div class="progress-bar-class-progress-wrapper">
											{predictionResult.value.length > 0 && (
												<div
													class={$cn(
														"progress-bar-class-progress",
														predictionResult.value[1][i] < 10 && "small-bar",
													)}
													style={`--progress-width: ${predictionResult.value[1][i]}`}
												>
													<span>{predictionResult.value[1][i]}%</span>
												</div>
											)}
										</div>
									</div>
								))}
							</div>
						)}
						{predictionResult.value.length > 0 && (
							<div class="prediction-output">
								<h4>Ausgabe:</h4>
								{predictionResult.value[0].outputMediaText && (
									<p class="prediction-output-text">
										{predictionResult.value[0].outputMediaText}
									</p>
								)}

								{predictionResult.value[0].outputMediaImage && (
									<img
										class="prediction-output-image"
										src={predictionResult.value[0].outputMediaImage}
										alt=""
									/>
								)}

								{predictionResult.value[0].outputMediaAudio && (
									<audio
										controls
										autoPlay
										class="prediction-output-image"
										src={predictionResult.value[0].outputMediaAudio}
									/>
								)}
							</div>
						)}
					</div>
				</>
			)}
		</div>
	);
}

export default Predict;
