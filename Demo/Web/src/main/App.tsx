import { RouteObject, RouterProvider, createBrowserRouter } from "react-router-dom";
import { account, muiCharts, muiComponents, notFound, root, settings } from "@constants/routes";

import Charts from "@pages/mui/Charts";
import Components from "@pages/mui/Components";
import CrumbLink from "src/fragments/breadcrumbs/CrumbLink";
import HelloWorld from "@pages/HelloWorld";
import Layout from "./Layout";
import Login from "@pages/login/LoginPage";
import NotFound from "@pages/NotFound";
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
				Component: HelloWorld,
			},
			{
				path: account,
				Component: Login,
			},
			{
				path: settings,
				Component: Settings,
			},
			{
				path: notFound,
				Component: NotFound,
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
