export const formatDate = (dateString: string): string => {
	const date = new Date(dateString);
	return date.toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});
};

export const addDays = (dateString: string, days: number): string => {
	const date = new Date(dateString);
	date.setDate(date.getDate() + days);
	return date.toISOString().split("T")[0];
};

export const getTodayISO = (): string => {
	return new Date().toISOString().split("T")[0];
};
