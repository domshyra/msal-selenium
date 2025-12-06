import { memo, useCallback } from "react";

import BorderPaper from "@fragments/paper/BorderPaper";
import { Button } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { setSnackbar } from "@redux/slices/snackbar";
import { useAppDispatch } from "@redux/hooks";

const AccessToken = memo(({ accessToken }: { accessToken: string }) => {
	const dispatch = useAppDispatch();

	const handleCopy = useCallback(() => {
		navigator.clipboard.writeText(accessToken).then(() => {
			dispatch(setSnackbar({ message: "Access Token copied to clipboard", severity: "success", show: true }));
		});
	}, [accessToken, dispatch]);

	return (
		<>
			<BorderPaper id="access-token-container" data-testid="access-token-container">
				<code style={{ wordBreak: "break-all", fontSize: "10px" }} data-testid="access-token">
					{accessToken}
				</code>
			</BorderPaper>
			<Button variant="text" onClick={handleCopy} sx={{ mt: 1 }} data-testid="copy-access-token-button" endIcon={<ContentCopyIcon />}>
				Copy Access Token
			</Button>
		</>
	);
});

export default AccessToken;
