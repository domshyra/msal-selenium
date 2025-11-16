import BorderPaper from "@fragments/paper/BorderPaper";
import { memo } from "react";

const DecodedToken = memo(({ decodedToken }: { decodedToken: string }) => (
	<BorderPaper id="decoded-token-container" data-testid="decoded-token-container">
		<code
			style={{
				fontSize: "10px",
				whiteSpace: "pre-wrap",
				wordWrap: "break-word",
				textAlign: "left",
				display: "block",
			}}
			data-testid="jwt-decode"
		>
			{decodedToken}
		</code>
	</BorderPaper>
));
export default DecodedToken;
