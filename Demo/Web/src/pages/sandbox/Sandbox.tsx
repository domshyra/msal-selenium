import BorderPaper from "@fragments/paper/BorderPaper";
import { Box } from "@mui/material";
import CircleButtons from "@fragments/buttons/CircleButton";
import DirectionalButton from "@fragments/buttons/DirectionalButton";
import StartButton from "@fragments/buttons/StartButton";

const Sandbox = () => {
	return (
		<Box sx={{ width: "100%", display: "flex", justifyContent: "center", mt: 2 }}>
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
				<DirectionalButton direction="Up" />
				<DirectionalButton direction="Down" />
				<DirectionalButton direction="Left" />
				<DirectionalButton direction="Right" />
				<CircleButtons />
				<StartButton />
			</BorderPaper>
		</Box>
	);
};

export default Sandbox;
