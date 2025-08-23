import BorderPaper from "@fragments/paper/BorderPaper";
import { memo } from "react";

const AccessToken = memo(({ accessToken }: { accessToken: string }) => (
	<BorderPaper>
		<code style={{ wordBreak: "break-all", fontSize: "10px" }} data-testid="access-token">
			{accessToken}
		</code>
	</BorderPaper>
));

export default AccessToken;
