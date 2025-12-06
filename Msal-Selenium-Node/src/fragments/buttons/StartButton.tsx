import { Button } from "@mui/material";
import { useAddButtonPressToSequence } from "@hooks/useAddButtonPressToSequence";
import { useTheme } from "@mui/material/styles";

const StartButton = () => {
	const theme = useTheme();
	const onClick = useAddButtonPressToSequence();
	const padding = `${theme.typography.pxToRem(10)} ${theme.typography.pxToRem(20)}`;
	const fontSize = theme.typography.pxToRem(16);
	return (
		<div style={{ textAlign: "center", marginTop: "20px" }}>
			<Button
				id="start-button"
				data-testid="start-button"
				variant="outlined"
				onClick={() => onClick("Start")}
				style={{
					color: theme.palette.text.primary,
					padding: padding,
					fontSize: fontSize,
					borderRadius: theme.shape.borderRadius,
					borderColor: theme.palette.text.primary,
					paddingLeft: theme.typography.pxToRem(64),
					paddingRight: theme.typography.pxToRem(64),
				}}
			>
				Start
			</Button>
		</div>
	);
};

export default StartButton;
