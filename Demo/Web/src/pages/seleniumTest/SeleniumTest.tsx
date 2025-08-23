import { Button } from "@mui/material";
import { Widget } from "@fragments/widgets/Widgets";

const Sandbox = () => {
	return (
		<Widget
			sx={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				height: "100vh",
				position: "relative",
			}}
		>
			{/* North Button */}
			<Button id="north-button" data-testid="north-button" variant="text" sx={{ position: "absolute", top: "10%" }}>
				North
			</Button>

			{/* South Button */}
			<Button id="south-button" data-testid="south-button" variant="text" sx={{ position: "absolute", bottom: "10%" }}>
				South
			</Button>

			{/* East Button */}
			<Button id="east-button" data-testid="east-button" variant="text" sx={{ position: "absolute", right: "10%" }}>
				East
			</Button>

			{/* West Button */}
			<Button id="west-button" data-testid="west-button" variant="text" sx={{ position: "absolute", left: "10%" }}>
				West
			</Button>
		</Widget>
	);
};

const SeleniumTest = () => {
	return <Sandbox />;
};

export default SeleniumTest;
