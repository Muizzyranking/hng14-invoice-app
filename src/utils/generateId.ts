export const generateId = (): string => {
	const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
	const randomLetters =
		letters[Math.floor(Math.random() * 26)] +
		letters[Math.floor(Math.random() * 26)];
	const randomNumbers = Math.floor(1000 + Math.random() * 9000).toString();
	return `${randomLetters}${randomNumbers}`;
};
