import { RouteObject, RouterProvider, createBrowserRouter } from "react-router-dom";
import { account, authenticated, notFound, root, seleniumSandbox, settings } from "@constants/routes";

import AuthenticatedPage from "@pages/authenticated/Authenticated";
import CrumbLink from "src/fragments/breadcrumbs/CrumbLink";
import Home from "@pages/Home";
import Layout from "./Layout";
import Login from "@pages/login/LoginPage";
import NotFound from "@pages/NotFound";
import ProtectedRoute from "@authentication/ProtectedRoute";
import Selenium from "@pages/seleniumTest/SeleniumTest";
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
			{ path: seleniumSandbox, Component: Selenium },
			{ path: settings, Component: Settings },
			{ path: notFound, Component: NotFound },
			{
				Component: ProtectedRoute,
				children: [
					// Protected routes go here
					{
						path: authenticated,
						Component: AuthenticatedPage,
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
