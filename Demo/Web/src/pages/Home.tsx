import { Box, Button, Divider, Grid, TextareaAutosize, Typography } from "@mui/material";
import { clientId, scopes } from "@authentication/msalConfig";
import { useEffect, useState } from "react";

import BorderPaper from "@fragments/paper/BorderPaper";
import { authenticated } from "@constants/routes";
import { testHelloFromMsalSelenium } from "msal-selenium";
// import { loginWithBearerToken } from "msal-selenium";
import { useNavigate } from "react-router-dom";

const Home = () => {
	const navigate = useNavigate();

	useEffect(() => {
		testHelloFromMsalSelenium();
	}, []);

	const [bearerToken, setBearerToken] = useState<string>("");

	const handleBearerToken = () => {
		loginWithBearerToken(JSON.parse(bearerToken), scopes, clientId);
		navigate(authenticated);
	};

	return (
		<Grid container spacing={1} direction="row" alignItems="center" justifyContent="center" sx={{ minHeight: "30vh", width: "100%" }} pb={4}>
			<Typography variant="h3" color="primary" noWrap component="div" fontWeight={600}>
				<Box display="flex" justifyContent="center">
					Welcome to the Msal Selenium Demo Application
				</Box>
			</Typography>
			<Grid size={12}>
				<Typography variant="body1" color="textSecondary" align="center" data-testid="sandbox-description">
					This is used as a sandbox to demo the nuget package and the react hooks.
				</Typography>
			</Grid>
			<Divider sx={{ width: "100%", my: 2 }} />
			<Box width="60%">
				<BorderPaper>
					<TextareaAutosize
						value={bearerToken}
						onChange={(e) => setBearerToken(e.target.value)}
						minRows={5}
						placeholder="Enter Bearer Token"
						style={{ width: "100%", padding: "8px", fontSize: "16px" }}
					/>
				</BorderPaper>
				<Button variant="outlined" color="primary" onClick={handleBearerToken} sx={{ mt: 2 }} data-testid="set-session-storage-button">
					Set sessionStorage & Silent Redirect
				</Button>
			</Box>
		</Grid>
	);
};

export default Home;
function loginWithBearerToken(arg0: any, scopes: string[], clientId: any) {
	throw new Error("Function not implemented.");
}

