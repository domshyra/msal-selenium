import { msalConfig as configuration, scopes, tenantId } from "./authentication/msalConfig";

import App from "./main/App";
import { MsalProvider } from "@azure/msal-react";
import { MsalSeleniumProvider } from "msal-selenium";
import Offline from "./components/offline/Offline";
import { PublicClientApplication } from "@azure/msal-browser";
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider as ReduxProvider } from "react-redux";
import setupStore from "@redux/store";

const store = setupStore({});
const instance = new PublicClientApplication(configuration);
const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);

root.render(
	<React.StrictMode>
		<ReduxProvider store={store}>
			<MsalProvider instance={instance}>
				<MsalSeleniumProvider
					configuration={{
						configuration,
						tenantId,
						scopes,
						instance,
					}}
				>
					<Offline>
						<App />
					</Offline>
				</MsalSeleniumProvider>
			</MsalProvider>
		</ReduxProvider>
	</React.StrictMode>
);
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
