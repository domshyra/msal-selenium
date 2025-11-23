import { Box, Container, Tab } from "@mui/material";
import { SyntheticEvent, useState } from "react";
import { TabContext, TabList, TabPanel } from "@mui/lab";

import AccessToken from "@components/account/AccessToken";
import ClaimsTable from "@components/account/ClaimsTable";
import DecodedToken from "@components/account/DecodedToken";
import Typography from "@mui/material/Typography";
import { jwtDecode } from "jwt-decode";
import { useMsalSeleniumAuthorizationSelector } from "msal-selenium";

const Authenticated = () => {
	const authorization = useMsalSeleniumAuthorizationSelector((state) => state.authorization);
	const jwt = authorization?.accessToken ? jwtDecode(authorization?.accessToken) : null;
	const decodedToken = JSON.stringify(jwt, null, 2);
	const accessTokenTabId = "access-token-tab";
	const decodedTokenTabId = "decoded-token-tab";
	const claimsTableTabId = "claims-table-tab";
	const [tabId, setTabId] = useState(accessTokenTabId);

	const handleChange = (_event: SyntheticEvent, newValue: string) => {
		setTabId(newValue);
	};

	return (
		<Container sx={{ width: "100%", textAlign: "center" }} data-testid="authenticated-container">
			<Typography variant="h4" component="h1" id="authenticated-header" data-testid="authenticated-header">
				You've made it in {authorization.name ?? authorization.username}!
			</Typography>
			<Box sx={{ width: "100%", maxHeight: "75vh", typography: "body1" }}>
				<TabContext value={tabId}>
					<Box sx={{ borderBottom: 1, borderColor: "divider" }}>
						<TabList onChange={handleChange} aria-label="ms jwt tabs" centered>
							<Tab label="Access Token" value={accessTokenTabId} data-testid={accessTokenTabId} id={accessTokenTabId} />
							<Tab label="Decoded Token" value={decodedTokenTabId} data-testid={decodedTokenTabId} id={decodedTokenTabId} />
							<Tab label="Claims Table" value={claimsTableTabId} data-testid={claimsTableTabId} id={claimsTableTabId} />
						</TabList>
					</Box>
					<TabPanel value={accessTokenTabId}>
						<AccessToken accessToken={authorization.accessToken ?? ""} />
					</TabPanel>
					<TabPanel value={decodedTokenTabId}>
						<DecodedToken decodedToken={decodedToken} />
					</TabPanel>
					<TabPanel value={claimsTableTabId}>
						<ClaimsTable jwt={jwt} />
					</TabPanel>
				</TabContext>
			</Box>
		</Container>
	);
};

export default Authenticated;
