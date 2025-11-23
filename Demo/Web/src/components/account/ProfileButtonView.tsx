import { msalConfig, scopes, tenantId } from "@authentication/msalConfig";

import AccountCircle from "@mui/icons-material/AccountCircle";
import { Configuration } from "@azure/msal-browser";
import { IconButton } from "@mui/material";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

// import useHandleMsalSeleniumLogout from "msal-selenium";

interface ProfileButtonViewProps {
	anchorEl: Element | null;
	handleClickProfile: (event: { currentTarget: Element }) => void;
	handleCloseProfile: () => void;
}

const ProfileButtonView = ({ anchorEl, handleClickProfile, handleCloseProfile }: ProfileButtonViewProps) => {
	const handleLogout = useHandleMsalSeleniumLogout(msalConfig, tenantId, scopes);
	return (
		<>
			<IconButton
				size="large"
				aria-label="account of current user"
				aria-controls="menu-appbar"
				aria-haspopup="true"
				onClick={handleClickProfile}
				color="inherit"
				id="logout-btn"
			>
				<AccountCircle />
			</IconButton>
			<Menu
				sx={{ mt: "45px" }}
				id="menu-appbar"
				anchorEl={anchorEl}
				anchorOrigin={{
					vertical: "top",
					horizontal: "right",
				}}
				keepMounted
				transformOrigin={{
					vertical: "top",
					horizontal: "right",
				}}
				open={Boolean(anchorEl)}
				onClose={handleCloseProfile}
			>
				<MenuItem onClick={() => handleLogout} aria-label="Log out" title="Log out" id="logout-btn-confirm">
					Log Out
				</MenuItem>
			</Menu>
		</>
	);
};

export default ProfileButtonView;
function useHandleMsalSeleniumLogout(msalConfig: Configuration, tenantId: any, scopes: string[]) {
	throw new Error("Function not implemented.");
}

