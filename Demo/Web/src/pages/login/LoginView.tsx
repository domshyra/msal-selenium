import { Box, Button, Container, FormHelperText, Typography } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";

import BorderPaper from "@fragments/paper/BorderPaper";
import TextField from "@fragments/textField/TextField";
import { isLocal } from "@tools/env";
import { useAppSelector } from "@redux/hooks";
// import { useHandleMsalSeleniumLogout } from "msal-selenium";
import { useIsAuthenticated } from "@azure/msal-react";

export interface LoginViewProps {
	registerCallback: () => void;
	methods: ReturnType<typeof useForm>;
	loginCallback: () => void;
	loading: boolean;
	helperText: string;
}

const LoginView = ({ methods, loginCallback, registerCallback, loading, helperText }: LoginViewProps) => {
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const authenticated = useIsAuthenticated();
	const handleLogout = useHandleMsalSeleniumLogout();

	if (authorization.accessToken && authenticated) {
		return (
			<Container maxWidth="sm">
				<Button onClick={() => handleLogout}>Logout</Button>
			</Container>
		);
	}
	return (
		<Container maxWidth="sm">
			<BorderPaper>
				<FormProvider {...methods}>
					<Box component="form" noValidate sx={{ mt: 1 }}>
						<Typography variant="h4" component="div" pb={0}>
							<Box sx={{ textAlign: "center" }}>Login</Box>
						</Typography>
						<TextField name="email" label="email" id="email" rules={{ required: "email is required." }} dataType="string" />
						<TextField
							type="password"
							name="password"
							label="password"
							id="password"
							rules={{ required: "password is required." }}
							dataType="string"
						/>
						{helperText ? <FormHelperText error>{helperText}</FormHelperText> : null}
						<Box sx={{ display: "flex", justifyContent: "space-between", paddingTop: 4 }}>
							<Button variant="outlined" color="success" onClick={registerCallback} disabled={!isLocal()} loading={loading}>
								Register
							</Button>
							<Button variant="outlined" color="success" onClick={loginCallback} loading={loading}>
								Login
							</Button>
						</Box>
					</Box>
					{/* <DevTool control={methods.control} /> */}
				</FormProvider>
			</BorderPaper>
		</Container>
	);
};

export default LoginView;

function useHandleMsalSeleniumLogout() {
	throw new Error("Function not implemented.");
}

