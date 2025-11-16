import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export type ButtonPressEventNames = "up" | "down" | "left" | "right" | "A" | "B" | "Start";

export type SnackbarMessage = {
	buttonSequence: ButtonPressEventNames[];
	directionsPressed: boolean;
	aBPressed: boolean;
	startPressed: boolean;
};

const initialState: SnackbarMessage = {
	buttonSequence: [],
	directionsPressed: false,
	aBPressed: false,
	startPressed: false,
};

export const directionalCode: ButtonPressEventNames[] = ["up", "up", "down", "down", "left", "left", "right", "right"];
export const directionalAndCircleCode: ButtonPressEventNames[] = [...directionalCode, "A", "B"];
export const fullCode: ButtonPressEventNames[] = [...directionalAndCircleCode, "Start"];

/* istanbul ignore next */
const sandbox = createSlice({
	name: "sandbox",
	initialState: initialState,
	reducers: {
		addButtonPressToSequence: (state: SnackbarMessage, action: PayloadAction<ButtonPressEventNames>) => {
			return {
				...state,
				buttonSequence: [...state.buttonSequence, action.payload],
			};
		},
		setDirectionsPressed: (state: SnackbarMessage, action: PayloadAction<boolean>) => {
			return {
				...state,
				directionsPressed: action.payload,
			};
		},
		setABPressed: (state: SnackbarMessage, action: PayloadAction<boolean>) => {
			return {
				...state,
				aBPressed: action.payload,
			};
		},
		setStartPressed: (state: SnackbarMessage, action: PayloadAction<boolean>) => {
			return {
				...state,
				startPressed: action.payload,
			};
		},
		resetState: () => {
			return initialState;
		},
		resetPressedSequence: (state: SnackbarMessage, action: PayloadAction<ButtonPressEventNames[]>) => {
			return {
				...state,
				buttonSequence: [...action.payload],
			};
		},
	},
});

export const { addButtonPressToSequence, resetPressedSequence, resetState, setABPressed, setStartPressed, setDirectionsPressed } = sandbox.actions;

export default sandbox.reducer;
