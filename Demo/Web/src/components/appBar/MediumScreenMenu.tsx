import { Box, Link } from "@mui/material";

import AppBarTitle from "@fragments/appBar/AppBarTitle";
import Menu from "@fragments/appBar/Menu";
import { MenuProps } from "@fragments/appBar/props";
import { NavLink } from "react-router-dom";
import ProfileButton from "@components/account/ProfileButton";
import SettingsButton from "@fragments/appBar/SettingButton";
import { authenticated as authedRoute } from "@constants/routes";
import { useIsAuthenticated } from "@azure/msal-react";

const MediumScreenMenu = (props: MenuProps) => {
	const { accessToken, showHamburgerMenu } = props;
	const authenticated = useIsAuthenticated();

	const showAuthedElements = accessToken && authenticated;
	return (
		<Box
			sx={{
				flexDirection: "row",
				justifyContent: "space-between",
				alignItems: "center",
				alignContent: "center",
				display: { xs: "none", md: "flex" },
				width: "100vw",
				textAlign: "center",
			}}
		>
			<Box sx={{ flexShrink: 1 }}>
				{showHamburgerMenu ? <Menu {...props} /> : null}
				<Link
					underline="none"
					to={authedRoute}
					color="inherit"
					component={NavLink}
					sx={{ ml: 2, mt: 2, display: showAuthedElements ? "inline" : "none" }}
				>
					Authenticated Page
				</Link>
			</Box>

			<AppBarTitle />
			<Box sx={{ flexShrink: 0 }}>
				{showAuthedElements && <ProfileButton />}
				<SettingsButton />
			</Box>
		</Box>
	);
};

export default MediumScreenMenu;
