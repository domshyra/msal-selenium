import BorderPaper from "@fragments/paper/BorderPaper";
import CardinalButton from "@fragments/buttons/CardinalButton";
import CircleButtons from "@fragments/buttons/CircleButton";
import { Container } from "@mui/material";
import StartButton from "@fragments/buttons/StartButton";

const Sandbox = () => {
	return (
		<Container sx={{ width: "100%" }}>
			<BorderPaper
				sx={{
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					justifyContent: "center",
					height: "60vh",
					width: "60vw",
					position: "relative",
					mx: 12,
				}}
			>
				<CardinalButton direction="North" />
				<CardinalButton direction="South" />
				<CardinalButton direction="East" />
				<CardinalButton direction="West" />
				<CircleButtons />
				<StartButton />
			</BorderPaper>
		</Container>
	);
};

export default Sandbox;
