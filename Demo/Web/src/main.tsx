import App from "./main/App";
import { MsalProvider } from "@azure/msal-react";
import { MsalSeleniumProvider } from "msal-selenium";
import Offline from "./components/offline/Offline";
import { PublicClientApplication } from "@azure/msal-browser";
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider as ReduxProvider } from "react-redux";
import { msalConfig } from "./authentication/msalConfig";
import setupStore from "@redux/store";

const store = setupStore({});
const msalInstance = new PublicClientApplication(msalConfig);
const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);

root.render(
	<React.StrictMode>
		<ReduxProvider store={store}>
			<MsalProvider instance={msalInstance}>
				<MsalSeleniumProvider>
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
