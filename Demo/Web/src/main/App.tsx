import { RouteObject, RouterProvider, createBrowserRouter } from "react-router-dom";
import { account, authenticated, forbidden, logout, notFound, root, seleniumSandbox as sandbox, settings } from "@constants/routes";

import AuthenticatedPage from "@pages/authenticated/Authenticated";
import CrumbLink from "src/fragments/breadcrumbs/CrumbLink";
import Forbidden from "@pages/Forbidden";
import Home from "@pages/Home";
import Layout from "./Layout";
import Login from "@pages/login/LoginPage";
import Logout from "@pages/Logout";
import NotFound from "@pages/NotFound";
import ProtectedRoute from "@authentication/ProtectedRoute";
import SandboxPage from "@pages/sandbox/Sandbox";
import Settings from "@pages/settings/Settings";

const routes: RouteObject[] = [
	{
		Component: Layout,
		children: [
			{
				path: root,
				handle: {
					crumb: () => <CrumbLink to={root} text="Home" />,
				},
				Component: Home,
			},
			{ path: account, Component: Login },

			{ path: settings, Component: Settings },
			{ path: notFound, Component: NotFound },
			{ path: logout, Component: Logout },
			{ path: forbidden, Component: Forbidden },
			{
				// Component: ProtectedRoute,
				children: [
					// Protected routes go here
					{
						path: authenticated,
						Component: AuthenticatedPage,
						handle: {
							crumb: () => <CrumbLink to={root} text="Home" />,
						},
					},
					{
						path: sandbox,
						Component: SandboxPage,
						handle: {
							crumb: () => <CrumbLink to={root} text="Home" />,
						},
					},
				],
			},
		],
	},
];

/**
 * The router configuration for the whole application.
 */
const router = createBrowserRouter(routes);

function App() {
	return <RouterProvider router={router} />;
}

export default App;
