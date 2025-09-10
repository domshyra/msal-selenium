import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import localizedFormat from "dayjs/plugin/localizedFormat";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(localizedFormat);
dayjs.extend(relativeTime);
dayjs.extend(duration);

/**
 * Calculates the time remaining until the given expiration date.
 *
 * @param {string} expiresOn - The expiration date in string format.
 * @returns An object containing the current time, time to expire in milliseconds, and the expiration date.
 */
export function getExpirationTimes(expiresOn: string) {
	const expiresOnDt = new Date(JSON.parse(expiresOn));
	const currentTime = new Date();
	const expiresOnDtDayJs = dayjs(expiresOnDt);
	const currentTimeDayJs = dayjs(currentTime);
	const timeToExpireInMilliseconds = expiresOnDtDayJs.diff(currentTimeDayJs);
	return { currentTime, timeToExpireInMilliseconds, expiresOnDt };
}