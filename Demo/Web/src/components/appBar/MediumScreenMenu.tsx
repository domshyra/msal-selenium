import { Box, Button, Link } from "@mui/material";
import { NavLink, useNavigate } from "react-router-dom";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";

import AppBarTitle from "@fragments/appBar/AppBarTitle";
import Menu from "@fragments/appBar/Menu";
import { MenuProps } from "@fragments/appBar/props";
import ProfileButton from "@components/account/ProfileButton";
import SettingsButton from "@fragments/appBar/SettingButton";
import { authenticated as authedRoute } from "@constants/routes";
import { handleLogout } from "@authentication/authorization";

const MediumScreenMenu = (props: MenuProps) => {
	const { accessToken, showHamburgerMenu } = props;
	const authenticated = useIsAuthenticated();
	const { instance } = useMsal();
	const navigate = useNavigate();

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
				<Link underline="none" to={authedRoute} color="inherit" component={NavLink}>
					Authenticated Page
				</Link>
			</Box>

			<AppBarTitle />
			<Box sx={{ flexShrink: 0 }}>
				{showAuthedElements && (
					<Button variant="text" color="secondary" onClick={() => handleLogout(instance, navigate)} aria-label="Log out" title="Log out">
						Log out
					</Button>
				)}
			</Box>
			<SettingsButton />
			{showAuthedElements && <ProfileButton />}
		</Box>
	);
};

export default MediumScreenMenu;
