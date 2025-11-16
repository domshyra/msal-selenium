import { Box, Button } from "@mui/material";
import { darken, lighten } from "@mui/material/styles";

import { styled } from "@mui/material/styles";
import { useAddButtonPressToSequence } from "@hooks/useAddButtonPressToSequence";

const CircleButton = styled(Button)(({ theme }) => ({
	borderRadius: "50%",
	minWidth: theme.typography.pxToRem(60),
	minHeight: theme.typography.pxToRem(60),
	width: theme.typography.pxToRem(60),
	height: theme.typography.pxToRem(60),
	backgroundColor: theme.palette.background.default,
	color: theme.palette.text.secondary,
	fontSize: theme.typography.pxToRem(32), // Adjusted text size based on theme
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	"&:hover": {
		backgroundColor:
			theme.palette.mode === "dark" ? darken(theme.palette.background.default, 0.8) : darken(theme.palette.background.default, 0.15),
		color: theme.palette.mode === "dark" ? lighten(theme.palette.text.secondary, 0.2) : darken(theme.palette.text.secondary, 0.2),
	},
}));

const CircleButtons = () => {
	const onClick = useAddButtonPressToSequence();

	return (
		<Box sx={{ display: "flex", gap: 1.5 }}>
			<CircleButton id="circle-button-a" data-testid="circle-button-a" onClick={() => onClick("A")}>
				A
			</CircleButton>
			<CircleButton id="circle-button-b" data-testid="circle-button-b" onClick={() => onClick("B")}>
				B
			</CircleButton>
		</Box>
	);
};

export default CircleButtons;
