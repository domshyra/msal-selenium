import { Box, AppBar as MuiAppBar, Toolbar, useTheme } from "@mui/material";
import { authenticated as authRoute, root, seleniumSandbox } from "@constants/routes";
import { useEffect, useState } from "react";

import { AppBarViewProps } from "./props";
import ContactEmergencyIcon from "@mui/icons-material/ContactEmergency";
import HomeIcon from "@mui/icons-material/Home";
import MediumScreenMenu from "@components/appBar/MediumScreenMenu";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { MenuItemProps } from "@fragments/appBar/props";
import SmallScreenMenu from "@components/appBar/SmallScreenMenu";
import { useIsAuthenticated } from "@azure/msal-react";

/**
 * Represents a styled app bar component.
 */
const AppBarView = (props: AppBarViewProps) => {
	const { anchorEl, open, hamburgerMenus, handleClick, handleClose, accessToken, showHamburgerMenu } = props;
	const theme = useTheme();
	const authenticated = useIsAuthenticated();
	const [menuItems, setMenuItems] = useState<Array<MenuItemProps>>([]);

	useEffect(() => {
		const newMenuItems: Array<MenuItemProps> = [
			{ label: "Home", path: root, icon: <HomeIcon /> },
			{ label: "Authenticated", path: authRoute, icon: <ContactEmergencyIcon /> },
		];

		if (accessToken && authenticated) {
			newMenuItems.push({ label: "Sandbox", path: seleniumSandbox, icon: <MenuBookIcon /> });
		}
		setMenuItems(newMenuItems);
	}, [accessToken, authenticated]);

	return (
		<Box sx={{ flexGrow: 1 }}>
			<MuiAppBar position="static" color="default" sx={{ boxShadow: theme.palette.mode === "dark" ? theme.shadows[3] : theme.shadows[2] }}>
				<Toolbar>
					<SmallScreenMenu
						accessToken={accessToken}
						anchorEl={anchorEl}
						hamburgerMenus={hamburgerMenus}
						handleClick={handleClick}
						handleClose={handleClose}
						menuItems={menuItems}
						open={open}
						showHamburgerMenu={showHamburgerMenu}
					/>
					<MediumScreenMenu
						accessToken={accessToken}
						anchorEl={anchorEl}
						hamburgerMenus={hamburgerMenus}
						handleClick={handleClick}
						handleClose={handleClose}
						menuItems={menuItems}
						open={open}
						showHamburgerMenu={showHamburgerMenu}
					/>
				</Toolbar>
			</MuiAppBar>
		</Box>
	);
};

export default AppBarView;
