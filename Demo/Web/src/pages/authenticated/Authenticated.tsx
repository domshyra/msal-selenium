import Typography from "@mui/material/Typography";

const Authenticated = () => {
	return (
		<div>
			<Typography variant="h4" component="h1" gutterBottom id="authenticated-header" data-testid="authenticated-header">
				You've made it in
			</Typography>
		</div>
	);
};

export default Authenticated;
