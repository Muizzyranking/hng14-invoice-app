const formatCurrency = (amount: number) =>
	new Intl.NumberFormat("en-GB", {
		style: "currency",
		currency: "GBP",
	}).format(amount);

export default formatCurrency;
