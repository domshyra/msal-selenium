import BorderPaper from "@fragments/paper/BorderPaper";
import { Box } from "@mui/material";
import CircleButtons from "@fragments/buttons/CircleButton";
import DirectionalButton from "@fragments/buttons/DirectionalButton";
import StartButton from "@fragments/buttons/StartButton";

type SandboxViewProps = {
	showStart?: boolean;
	showCircleButtons?: boolean;
};

const SandboxView = ({ showStart = false, showCircleButtons = false }: SandboxViewProps) => {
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
				<DirectionalButton direction="up" />
				<DirectionalButton direction="down" />
				<DirectionalButton direction="left" />
				<DirectionalButton direction="right" />
				<Box id="circle-buttons-div" sx={{ display: showCircleButtons ? "block" : "none" }}>
					<CircleButtons />
				</Box>
				<Box id="start-button-div" sx={{ display: showStart ? "block" : "none" }}>
					<StartButton />
				</Box>
			</BorderPaper>
		</Box>
	);
};

export default SandboxView;
