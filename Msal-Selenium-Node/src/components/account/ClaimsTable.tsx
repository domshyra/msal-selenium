import { Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";

import BorderPaper from "@fragments/paper/BorderPaper";
import { getClaimDescription } from "./claimsDictionary";
import { memo } from "react";

const ClaimsTable = memo(({ jwt }: { jwt: any }) => (
	<BorderPaper data-testid="claims-table-container" id="claims-table-container">
		<Table size="small" style={{ maxHeight: "65vh", overflowY: "auto", display: "block", marginBottom: 5 }}>
			<TableHead>
				<TableRow>
					<TableCell sx={{ fontWeight: "bold" }}>Claim</TableCell>
					<TableCell sx={{ fontWeight: "bold" }}>Value</TableCell>
					<TableCell sx={{ fontWeight: "bold" }}>Format</TableCell>
					<TableCell sx={{ fontWeight: "bold" }}>Notes</TableCell>
				</TableRow>
			</TableHead>
			<TableBody>
				{jwt &&
					Object.entries(jwt).map(([key, value]) => {
						const { format, description } = getClaimDescription(key);
						return (
							<TableRow key={key}>
								<TableCell sx={{ fontFamily: "monospace" }}>{key}</TableCell>
								<TableCell style={{ wordBreak: "break-all", width: "30vw" }}>{JSON.stringify(value, null, 2)}</TableCell>
								<TableCell> {format}</TableCell>
								<TableCell>{description}</TableCell>
							</TableRow>
						);
					})}
			</TableBody>
		</Table>
	</BorderPaper>
));

export default ClaimsTable;
