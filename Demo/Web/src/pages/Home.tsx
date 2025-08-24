import { Box, Grid, Typography } from "@mui/material";

const Home = () => {
	return (
		<Grid container spacing={1} direction="row" alignItems="center" justifyContent="center" sx={{ minHeight: "30vh", width: "100%" }} pb={4}>
			<Typography variant="h3" color="primary" noWrap component="div" fontWeight={600}>
				<Box display="flex" justifyContent="center">
					Welcome to the Msal Selenium Demo Application
				</Box>
			</Typography>
			<Grid size={12}>
				<Typography variant="body1" color="textSecondary" align="center">
					This is used as a sandbox to demo the nuget package and the react hooks.
				</Typography>
			</Grid>
		</Grid>
	);
};

export default Home;
