/* istanbul ignore next */
const isLocal = () => {
	return import.meta.env.MODE === "development";
};
/* istanbul ignore next */
const isTest = () => {
	return import.meta.env.MODE === "test";
};
/* istanbul ignore next */
const isProduction = () => {
	return import.meta.env.MODE === "production";
};
export { isLocal, isTest, isProduction };
