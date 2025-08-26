import { Box, Grid, Typography } from "@mui/material";

const Logout = () => {
	return (
		<Box pt={2}>
			<Grid container direction="row" justifyContent="center" display="flex" alignItems="center" sx={{ width: "100%" }}>
				<Grid>
					<Typography variant="h5" component="div" justifyContent="center" display="flex">
						You have successfully logged out.
					</Typography>
				</Grid>
			</Grid>
		</Box>
	);
};

export default Logout;
