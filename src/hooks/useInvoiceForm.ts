import { useCallback, useState } from "react";
import type { z } from "zod";
import { type InvoiceFormData, invoiceFormSchema } from "../schemas/invoice";
import type { Invoice, InvoiceItem } from "../types/invoice";

const emptyAddress = { street: "", city: "", postCode: "", country: "" };
const emptyItem = (): InvoiceItem => ({
	id: crypto.randomUUID(),
	name: "",
	quantity: 1,
	price: 0,
	total: 0,
});

export function useInvoiceForm(invoice?: Invoice) {
	const [formData, setFormData] = useState<InvoiceFormData>({
		description: invoice?.description ?? "",
		paymentTerms: invoice?.paymentTerms ?? 30,
		clientName: invoice?.clientName ?? "",
		clientEmail: invoice?.clientEmail ?? "",
		senderAddress: invoice?.senderAddress ?? { ...emptyAddress },
		clientAddress: invoice?.clientAddress ?? { ...emptyAddress },
		items: invoice?.items ?? [emptyItem()],
	});

	const [errors, setErrors] = useState<z.ZodError<InvoiceFormData> | null>(
		null,
	);
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);

	const updateField = useCallback(
		<K extends keyof InvoiceFormData>(field: K, value: InvoiceFormData[K]) => {
			setFormData((prev) => ({ ...prev, [field]: value }));
		},
		[],
	);

	const updateAddress = useCallback(
		(
			type: "sender" | "client",
			field: keyof typeof emptyAddress,
			value: string,
		) => {
			setFormData((prev) => ({
				...prev,
				[`${type}Address`]: { ...prev[`${type}Address`], [field]: value },
			}));
		},
		[],
	);

	const updateItem = useCallback(
		(index: number, field: keyof InvoiceItem, value: string | number) => {
			setFormData((prev) => ({
				...prev,
				items: prev.items.map((item, i) => {
					if (i !== index) return item;
					const updated = { ...item, [field]: value };
					updated.total = Number(updated.quantity) * Number(updated.price);
					return updated;
				}),
			}));
		},
		[],
	);

	const addItem = useCallback(() => {
		setFormData((prev) => ({ ...prev, items: [...prev.items, emptyItem()] }));
	}, []);

	const removeItem = useCallback((index: number) => {
		setFormData((prev) => ({
			...prev,
			items: prev.items.filter((_, i) => i !== index),
		}));
	}, []);

	const validate = useCallback((): boolean => {
		const result = invoiceFormSchema.safeParse(formData);
		if (!result.success) {
			setErrors(result.error);
			return false;
		}
		setErrors(null);
		return true;
	}, [formData]);

	const getFieldError = useCallback(
		(path: string): string | undefined => {
			if (!errors) return undefined;
			const issue = errors.issues.find((i) => i.path.join(".") === path);
			return issue?.message;
		},
		[errors],
	);

	return {
		formData,
		errors,
		isDropdownOpen,
		setIsDropdownOpen,
		updateField,
		updateAddress,
		updateItem,
		addItem,
		removeItem,
		validate,
		getFieldError,
	};
}
