import {
	ButtonPressEventNames,
	directionalAndCircleCode,
	directionalCode,
	fullCode,
	setABPressed,
	setDirectionsPressed,
	setStartPressed,
} from "@redux/slices/sandbox";
import { useAppDispatch, useAppSelector } from "@redux/hooks";

import SandboxView from "./SandboxView";
import { useEffect } from "react";
import { useSetSnackbarAlert } from "@hooks/useSetSnackbarAlert";

const Sandbox = () => {
	const setMessage = useSetSnackbarAlert();
	const dispatch = useAppDispatch();
	const { buttonSequence: sequence, directionsPressed, startPressed, aBPressed } = useAppSelector((state) => state.sandbox);
	//Todo: write this better using object functions
	const codeUnlocked = aBPressed && startPressed && directionsPressed;

	// if the up button is pressed twice, lets start the Konami code sequence
	useEffect(() => {
		if (codeUnlocked) {
			console.log("UNLOCKED");
			setMessage({ message: "You did it!" });
			//TODO! add react confetti here
		}
	}, [setMessage, codeUnlocked]);

	useEffect(() => {
		const readCode = (codeToMatchTo: ButtonPressEventNames[]): boolean => {
			let j = 0;
			for (let i = 0; i <= sequence.length; i++) {
				if (j === codeToMatchTo.length && i === sequence.length) {
					//we have parsed all the contents there for it's the code we need, and it's the last bit of the input stream
					return true;
				}
				if (sequence[i] === codeToMatchTo[j]) {
					j++;
					continue;
				}
				j = 0; // didn't match so reset
			}
			return false;
		};
		//these if statements are just here to show buttons once "enough" of the sequence has been punched in to display the ui elements
		if (sequence.length >= directionalCode.length && !directionsPressed) {
			dispatch(setDirectionsPressed(readCode(directionalCode)));
		}
		if (sequence.length >= directionalAndCircleCode.length && !aBPressed) {
			dispatch(setABPressed(readCode(directionalAndCircleCode)));
		}
		if (sequence.length >= fullCode.length && !startPressed) {
			dispatch(setStartPressed(readCode(fullCode)));
		}
	}, [sequence, dispatch, directionsPressed, aBPressed, startPressed]);

	return <SandboxView showCircleButtons={directionsPressed} showStart={directionsPressed && aBPressed} />;
};

export default Sandbox;
