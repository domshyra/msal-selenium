import { Grid, Link, Typography } from "@mui/material";

import AppBarView from "./AppBarView";
import MenuItem from "@mui/material/MenuItem";
import { MenuItemProps } from "@fragments/appBar/props";
import { NavLink } from "react-router-dom";
import { isLocal } from "@tools/env";
import { useAppSelector } from "@redux/hooks";
import { useIsAuthenticated } from "@azure/msal-react";
import { useState } from "react";

/**
 * Represents a styled app bar component.
 */
const AppBar = () => {
	//for hamburger menu
	const [anchorEl, setAnchorEl] = useState<Element | null>(null);
	const open = Boolean(anchorEl);
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const accessToken = authorization?.accessToken;
	const authenticated = useIsAuthenticated();

	const handleClick = (event: { currentTarget: Element }) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	const hamburgerMenus = (items: MenuItemProps[]) => {
		return items
			.filter((x) => (accessToken && x.protected) || !x.protected)
			.map((item) => (
				<Link underline="none" component={NavLink} to={item.path} key={item.path}>
					<MenuItem onClick={handleClose} aria-label={`Show ${item.label}`} title={`Show ${item.label}`}>
						<Grid container direction="row" alignContent="center" alignItems="center">
							<Typography>{item.label}</Typography>
						</Grid>
					</MenuItem>
				</Link>
			));
	};
	const showHamburgerMenu = (accessToken != null && authenticated) || isLocal(); //TODO remove use authenticated if using msal

	return (
		<AppBarView
			accessToken={accessToken}
			anchorEl={anchorEl}
			hamburgerMenus={hamburgerMenus}
			handleClick={handleClick}
			handleClose={handleClose}
			open={open}
			showHamburgerMenu={showHamburgerMenu}
		/>
	);
};

export default AppBar;
