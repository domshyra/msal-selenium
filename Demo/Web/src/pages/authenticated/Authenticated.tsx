import { Box, Container, Tab } from "@mui/material";
import { TabContext, TabList, TabPanel } from "@mui/lab";

import AccessToken from "@components/account/AccessToken";
import ClaimsTable from "@components/account/ClaimsTable";
import DecodedToken from "@components/account/DecodedToken";
import Typography from "@mui/material/Typography";
import { jwtDecode } from "jwt-decode";
import { useAppSelector } from "@redux/hooks";
import { useState } from "react";

const Authenticated = () => {
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const jwt = authorization?.accessToken ? jwtDecode(authorization?.accessToken) : null;
	const decodedToken = JSON.stringify(jwt, null, 2);
	const [value, setValue] = useState("1");

	const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
		setValue(newValue);
	};

	return (
		<Container sx={{ width: "100%", textAlign: "center" }}>
			<Typography variant="h4" component="h1" id="authenticated-header" data-testid="authenticated-header">
				You've made it in {authorization.name ?? authorization.username}!
			</Typography>
			<Box sx={{ width: "100%", maxHeight: "75vh", typography: "body1" }}>
				<TabContext value={value}>
					<Box sx={{ borderBottom: 1, borderColor: "divider" }}>
						<TabList onChange={handleChange} aria-label="lab API tabs example">
							<Tab label="Access Token" value="1" data-testid="access-token-tab" />
							<Tab label="Decoded Token" value="2" data-testid="decoded-token-tab" />
							<Tab label="Claims Table" value="3" data-testid="claims-table-tab" />
						</TabList>
					</Box>
					<TabPanel value="1">
						<AccessToken accessToken={authorization.accessToken ?? ""} />
					</TabPanel>
					<TabPanel value="2">
						<DecodedToken decodedToken={decodedToken} />
					</TabPanel>
					<TabPanel value="3">
						<ClaimsTable jwt={jwt} />
					</TabPanel>
				</TabContext>
			</Box>
		</Container>
	);
};

export default Authenticated;
