import AccountCircle from "@mui/icons-material/AccountCircle";
import { IconButton } from "@mui/material";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { logout } from "@constants/routes";
import useHandleMsalSeleniumLogout from "@hooks/useHandleMsalSeleniumLogout";
import { useNavigate } from "react-router-dom";

interface ProfileButtonViewProps {
	anchorEl: Element | null;
	handleClickProfile: (event: { currentTarget: Element }) => void;
	handleCloseProfile: () => void;
}

const ProfileButtonView = ({ anchorEl, handleClickProfile, handleCloseProfile }: ProfileButtonViewProps) => {
	const handleLogout = useHandleMsalSeleniumLogout();
	const navigate = useNavigate();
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
				open={anchorEl ? true : false}
				onClose={handleCloseProfile}
			>
				<MenuItem
					onClick={() => {
						handleLogout();
						navigate(logout);
					}}
					aria-label="Log out"
					title="Log out"
					id="logout-btn-confirm"
				>
					Log Out
				</MenuItem>
			</Menu>
		</>
	);
};

export default ProfileButtonView;
