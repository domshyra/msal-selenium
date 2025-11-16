import { Button } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useAddButtonPressToSequence } from "@hooks/useAddButtonPressToSequence";

const DirectionalButton = ({ direction }: { direction: "up" | "down" | "left" | "right" }) => {
	const onClick = useAddButtonPressToSequence();
	const id = `${direction}-button`;

	const icon =
		direction === "up" ? (
			<ExpandLessIcon />
		) : direction === "down" ? (
			<ExpandMoreIcon />
		) : direction === "right" ? (
			<ChevronRightIcon />
		) : (
			<ChevronLeftIcon />
		);
	return (
		<Button
			id={id}
			data-testid={id}
			variant="outlined"
			size="large"
			onClick={() => onClick(direction)}
			sx={{
				position: "absolute",
				[direction === "up" ? "top" : direction === "down" ? "bottom" : direction === "right" ? "right" : "left"]: "10%",
			}}
			startIcon={icon}
			endIcon={icon}
		>
			{direction}
		</Button>
	);
};

export default DirectionalButton;
