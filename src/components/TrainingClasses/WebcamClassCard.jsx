import "./WebcamClassCard.css";
import { useSignal } from "@preact/signals";
import { useEffect, useRef } from "preact/hooks";
import { $cn } from "../../lib/utils";
import {
	dataGather,
	gatherClass,
	imageCount,
	removeWebcamClass,
	updateWebcamClass,
} from "../../lib/webcamClassesState";

/** @typedef {import('../../lib/webcamClassesState').WebcamClass} WebcamClass */

/**
 *
 * @param {{trainingClass: WebcamClass, webcamElement: any}} params
 * @returns
 */
function ClassCard({ trainingClass, webcamElement }) {
	const editTitle = useSignal(false);
	const currentTitle = useSignal(trainingClass.name);
	const inputElement = useRef(null);
	function changeTitle() {
		updateWebcamClass(trainingClass.name, { name: currentTitle.value });
		editTitle.value = false;
	}

	function onTitleInput(event) {
		currentTitle.value = event.target.value;
	}

	useEffect(() => {
		if (editTitle.value) {
			inputElement.current.select();
		}
	});

	return (
		<li
			class={$cn(
				trainingClass.isActive && "active-class",
				"training-class-card",
				`class-${trainingClass.id}`,
			)}
		>
			{/* CARD HEADER */}
			<div class="card-header">
				<div class="card-title">
					<h3 class="card-title--text">
						<input
							ref={inputElement}
							disabled={!editTitle.value}
							class="title-input"
							onInput={onTitleInput}
							type="text"
							value={currentTitle}
						/>
					</h3>
				</div>
			</div>

			<div class="card-body">
				{trainingClass.imagesFeatures.length > 0 && (
					<div class="card-stats">
						<div class="card-stats-images-count">
							Bilder aufgenommen: <b>{trainingClass.imagesFeatures.length}</b>
						</div>
					</div>
				)}

				<button type="button"
					onMouseDown={() => {
						gatherClass.value = trainingClass.id;
						dataGather(webcamElement.current, trainingClass.name);
						imageCount.value = 0;
					}}
					onMouseUp={() => (gatherClass.value = -1)}
					class="gather-images-btn tmNestedButton"
				>
					Bilder aufnehmen{" "}
					<span
						class={$cn(
							imageCount.value < 15 && "text-red",
							imageCount.value >= 15 && "text-orange",
							imageCount.value >= 30 && "text-yellow",
							imageCount.value >= 50 && "text-lightgreen",
							imageCount.value >= 80 && "text-darkgreen",
						)}
					>
						{gatherClass.value === trainingClass.id && imageCount.value}
					</span>
				</button>
			</div>

			<div class="class-card-controls">
				{/* EDIT TITLE */}
				{!editTitle.value && (
					<button type="button"
						onClick={() => (editTitle.value = true)}
						class="edit-title-btn icon-btn icon-btn-small"
					>
						<img class="icon" src="./pen.svg" alt="" />
					</button>
				)}
				{editTitle.value && (
					<button type="button"
						onClick={changeTitle}
						class="finish-edit-title-btn icon-btn icon-btn-small"
					>
						<img class="icon" src="./check.svg" alt="" />
					</button>
				)}
				{/* ACTIVATE Class */}
				{!trainingClass.isActive && (
					<button type="button"
						onClick={() =>
							updateWebcamClass(trainingClass.name, { isActive: true })
						}
						class="activate-btn icon-btn icon-btn-small"
					>
						<img class="icon" src="./eye.svg" alt="" />
					</button>
				)}
				{trainingClass.isActive && (
					<button type="button"
						onClick={() =>
							updateWebcamClass(trainingClass.name, { isActive: false })
						}
						class="deactivate-btn icon-btn icon-btn-small"
					>
						<img class="icon" src="./eye-off.svg" alt="" />
					</button>
				)}
				<button type="button"
					onClick={() => removeWebcamClass(trainingClass.name)}
					class="delete-btn icon-btn icon-btn-small"
				>
					<img class="icon" src="./x.svg" alt="" />
				</button>
			</div>
		</li>
	);
}

export default ClassCard;
