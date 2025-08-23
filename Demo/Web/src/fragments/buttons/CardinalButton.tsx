import { Button } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const onClick = (direction: string) => {
	console.info(`${direction} button clicked`);
};

const CardinalButton = ({ direction }: { direction: string }) => {
	const id = `${direction.toLowerCase()}-button`;

	const icon =
		direction.toLowerCase() === "north" ? (
			<ExpandLessIcon />
		) : direction.toLowerCase() === "south" ? (
			<ExpandMoreIcon />
		) : direction.toLowerCase() === "east" ? (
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
				[direction.toLowerCase() === "north"
					? "top"
					: direction.toLowerCase() === "south"
						? "bottom"
						: direction.toLowerCase() === "east"
							? "right"
							: "left"]: "10%",
			}}
			startIcon={icon}
			endIcon={icon}
		>
			{direction}
		</Button>
	);
};

export default CardinalButton;
