import { z } from "zod";

export const addressSchema = z.object({
	street: z.string().min(1, "can't be empty"),
	city: z.string().min(1, "can't be empty"),
	postCode: z.string().min(1, "can't be empty"),
	country: z.string().min(1, "can't be empty"),
});

export const invoiceItemSchema = z.object({
	id: z.string().uuid(),
	name: z.string().min(1, "can't be empty"),
	quantity: z.number().int().min(1, "must be > 0"),
	price: z.number().min(0, "must be ≥ 0"),
	total: z.number(),
});

export const invoiceFormSchema = z.object({
	description: z.string().min(1, "can't be empty"),
	paymentTerms: z.number(),
	clientName: z.string().min(1, "can't be empty"),
	clientEmail: z.string().email("invalid email"),
	senderAddress: addressSchema,
	clientAddress: addressSchema,
	items: z.array(invoiceItemSchema).min(1, "An item must be added"),
});

export type InvoiceFormData = z.infer<typeof invoiceFormSchema>;
