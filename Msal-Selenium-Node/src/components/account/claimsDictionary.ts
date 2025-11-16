// Function to map claims to their descriptions
export const getClaimDescription = (key: string): { format: string; description: string } => {
	switch (key) {
		case "aud":
			return {
				format: "String (App ID GUID)",
				description:
					"Identifies the intended recipient of the token. In id_tokens, the audience is your app's Application ID, assigned to your app in the Azure portal. This value should be validated. The token should be rejected if it fails to match your app's Application ID.",
			};
		case "iss":
			return {
				format: "String (issuer URI)",
				description:
					"Identifies the issuer, or 'authorization server' that constructs and returns the token. It also identifies the tenant for which the user was authenticated.",
			};
		case "iat":
			return {
				format: "int (Unix timestamp)",
				description: "Indicates when the authentication for the token occurred.",
			};
		case "idp":
			return {
				format: "String (STS URI)",
				description: "Records the identity provider that authenticated the subject of the token.",
			};
		case "nbf":
			return {
				format: "int (Unix timestamp)",
				description: "Identifies the time before which the JWT can't be accepted for processing.",
			};
		case "exp":
			return {
				format: "int (Unix timestamp)",
				description: "Identifies the expiration time on or after which the JWT can't be accepted for processing.",
			};
		case "c_hash":
			return {
				format: "String",
				description: "The code hash is included in ID tokens only when the ID token is issued with an OAuth 2.0 authorization code.",
			};
		case "at_hash":
			return {
				format: "String",
				description:
					"The access token hash is included in ID tokens only when the ID token is issued from the /authorize endpoint with an OAuth 2.0 access token.",
			};
		case "aio":
			return {
				format: "Opaque String",
				description: "An internal claim that's used to record data for token reuse. Should be ignored.",
			};
		case "preferred_username":
			return {
				format: "String",
				description: "The primary username that represents the user. It could be an email address, phone number, or a generic username.",
			};
		case "email":
			return {
				format: "String",
				description: "Present by default for guest accounts that have an email address.",
			};
		case "name":
			return {
				format: "String",
				description: "The name claim provides a human-readable value that identifies the subject of the token.",
			};
		case "nonce":
			return {
				format: "String",
				description: "The nonce matches the parameter included in the original authorize request to the IDP.",
			};
		case "oid":
			return {
				format: "String (GUID)",
				description: "The immutable identifier for an object, in this case, a user account.",
			};
		case "roles":
			return {
				format: "Array of strings",
				description: "The set of roles that were assigned to the user who is logging in.",
			};
		case "rh":
			return {
				format: "Opaque String",
				description: "An internal claim used to revalidate tokens. Should be ignored.",
			};
		case "sub":
			return {
				format: "String",
				description: "The subject of the information in the token. For example, the user of an app.",
			};
		case "tid":
			return {
				format: "String (GUID)",
				description: "Represents the tenant that the user is signing in to.",
			};
		case "sid":
			return {
				format: "String (GUID)",
				description: "Represents a unique identifier for a session and will be generated when a new session is established.",
			};
		case "unique_name":
			return {
				format: "String",
				description: "Only present in v1.0 tokens. Provides a human-readable value that identifies the subject of the token.",
			};
		case "uti":
			return {
				format: "String",
				description: "Token identifier claim, equivalent to jti in the JWT specification.",
			};
		case "ver":
			return {
				format: "String (either 1.0 or 2.0)",
				description: "Indicates the version of the ID token.",
			};
		case "hasgroups":
			return {
				format: "Boolean",
				description: "If present, always true, denoting the user is in at least one group.",
			};
		case "groups":
			return {
				format: "JSON object",
				description: "For token requests that aren't limited in length, a link to the full groups list for the user is included.",
			};
		default:
			return { format: "String", description: "" };
	}
};
