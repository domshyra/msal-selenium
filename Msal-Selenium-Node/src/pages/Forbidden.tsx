import { Box, Typography } from "@mui/material";

const Forbidden = () => {
	return (
		<>
			<Box sx={{ flexGrow: 1, textAlign: "center" }}>
				<Typography pb={2} variant="h3">
					403 - Forbidden
				</Typography>
				<Typography variant="caption">You do not have permission to access this resource.</Typography>
			</Box>
		</>
	);
};
export default Forbidden;
