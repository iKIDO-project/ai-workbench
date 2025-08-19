/** @ts-ignore */
import "./TrainingClasses.css";

import { useSignal } from "@preact/signals";
import { useEffect, useRef } from "preact/hooks";
import { activeClassesType } from "../../lib/appState";
import { mbnModel, mediaStream, modifier } from "../../lib/teachableMachine";
import { addUploadClass, uploadClasses } from "../../lib/uploadClassesState";
import { $cn } from "../../lib/utils";
// @ts-ignore
import { addWebcamClass, webcamClasses } from "../../lib/webcamClassesState";
import UploadClassCard from "./UploadClassCard";
import WebcamClassCard from "./WebcamClassCard";

function TrainingClasses() {
	const inputType = useSignal("upload");

	const webcamElement = useRef(null);

	useEffect(() => {
		if (webcamElement.current) {
			webcamElement.current.srcObject = mediaStream.value;
		}
	}, [webcamElement]);

	const videoPlaying = useSignal(false);

	function changeInputType(newInputType) {
		activeClassesType.value = newInputType;
		inputType.value = newInputType;
	}

	return (
		<div class="training-classes">
			<div class="input-selection-medium">
				<div class="selection-inputs">
					<label
						class={$cn(
							"input-selection-label",
							"selection-label-upload",
							inputType.value === "upload" && "active",
						)}
						htmlFor="input-type-upload"
					>
						Upload
						<input
							onClick={() => {
								changeInputType("upload");
								videoPlaying.value = false;
							}}
							class="input-selection-input"
							value="upload"
							type="radio"
							name="input-type"
							id="input-type-upload"
						/>
					</label>
				</div>
				{!modifier.value.noWebcam && (
					<div class="selection-inputs">
						<label
							class={$cn(
								"input-selection-label",
								"selection-label-upload",
								inputType.value === "webcam" && "active",
							)}
							htmlFor="input-type-webcam"
						>
							Webcam
							<input
								onClick={() => {
									changeInputType("webcam");
								}}
								class="input-selection-input"
								value="webcam"
								type="radio"
								name="input-type"
								id="input-type-webcam"
							/>
						</label>
					</div>
				)}
			</div>
			{mbnModel.value !== null && (
					<div class="inputs">
						<div
							class={$cn(
								inputType.value !== "upload" && "hidden",
								"upload-classes",
							)}
						>
							<ul
								class={$cn(
									uploadClasses.value.length === 0 && "hidden",
									"classes-list",
								)}
							>
								{uploadClasses.value.map((c) => (
									<UploadClassCard trainingClass={c} key={c.name} />
								))}
							</ul>
							<div class="classes-controls">
								<button
									type={"button"}
									onClick={() => addUploadClass()}
									class="tmButton add-btn"
								>
									Klasse hinzufügen
								</button>
							</div>
						</div>

						<div
							class={$cn(
								"webcam-classes",
								inputType.value !== "webcam" && "hidden",
							)}
						>
							<div class="webcam-wrapper">
								<video
									class="webcam"
									id="webcam"
									autoPlay
									muted
									ref={webcamElement}
								/>
							</div>
							<ul
								class={$cn(
									webcamClasses.value.length === 0 && "hidden",
									"classes-list",
								)}
							>
								{webcamClasses.value.map((c) => (
									<WebcamClassCard
										trainingClass={c}
										webcamElement={webcamElement}
										key={c.name}
									/>
								))}
							</ul>
							<div class="classes-controls">
								<button type="button"
									onClick={() => addWebcamClass()}
									class="tmButton add-btn"
								>
									Klasse hinzufügen
								</button>
							</div>
						</div>
					</div>
			)}
		</div>
	);
}

export default TrainingClasses;
