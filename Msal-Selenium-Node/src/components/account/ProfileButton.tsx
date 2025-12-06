import ProfileButtonView from "./ProfileButtonView";
import { useState } from "react";
import { withRouter } from "./withRouter";

const ProfileButton = () => {
	//Profile Menu
	const [anchorEl, setAnchorProfileEl] = useState<Element | null>(null);
	//Auth

	const handleClickProfile = (event: { currentTarget: Element }) => {
		setAnchorProfileEl(event.currentTarget);
	};

	const handleCloseProfile = () => {
		setAnchorProfileEl(null);
	};

	return <ProfileButtonView anchorEl={anchorEl} handleClickProfile={handleClickProfile} handleCloseProfile={handleCloseProfile} />;
};

const ProfileButtonWithRouter = withRouter(ProfileButton);

export default ProfileButtonWithRouter;
