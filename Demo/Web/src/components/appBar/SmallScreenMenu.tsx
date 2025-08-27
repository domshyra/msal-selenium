import AppBarTitle from "@fragments/appBar/AppBarTitle";
import { Box } from "@mui/material";
import Menu from "@fragments/appBar/Menu";
import { MenuProps } from "@fragments/appBar/props";
import SettingsButton from "@fragments/appBar/SettingButton";

const SmallScreenMenu = (props: MenuProps) => {
	return (
		<Box
			sx={{
				flexDirection: "row",
				justifyContent: "space-between",
				alignItems: "center",
				alignContent: "center",
				display: { xs: "flex", md: "none" },
				width: "100vw",
				textAlign: "center",
			}}
		>
			<Box>
				<Menu {...props} />
			</Box>
			<Box sx={{ flexGrow: 1 }} />
			<AppBarTitle />
			<Box sx={{ flexGrow: 1 }} />
			<SettingsButton />
		</Box>
	);
};

export default SmallScreenMenu;
