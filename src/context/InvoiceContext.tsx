import { createContext, type ReactNode, useContext } from "react";
import { sampleInvoices } from "../data/sampleInvoices";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { FilterStatus, Invoice, InvoiceStatus } from "../types/invoice";
import { addDays, getTodayISO } from "../utils/formatDate";
import { generateId } from "../utils/generateId";

interface InvoiceContextType {
	invoices: Invoice[];
	filteredInvoices: Invoice[];
	filterStatus: FilterStatus;
	setFilterStatus: (status: FilterStatus) => void;
	getInvoice: (id?: string) => Invoice | undefined;
	createInvoice: (
		data: Omit<Invoice, "id" | "createdAt" | "paymentDue" | "total" | "status">,
		status: InvoiceStatus,
	) => void;
	updateInvoice: (
		id: string,
		data: Omit<Invoice, "id" | "createdAt" | "paymentDue" | "total" | "status">,
	) => void;
	deleteInvoice: (id: string) => void;
	markAsPaid: (id: string) => void;
}

const InvoiceContext = createContext<InvoiceContextType | undefined>(undefined);

export const InvoiceProvider = ({ children }: { children: ReactNode }) => {
	const [invoices, setInvoices] = useLocalStorage<Invoice[]>(
		"hng14-invoices",
		sampleInvoices,
	);
	const [filterStatus, setFilterStatus] = useLocalStorage<FilterStatus>(
		"hng14-invoice-filter",
		"all",
	);

	const filteredInvoices =
		filterStatus === "all"
			? invoices
			: invoices.filter((inv) => inv.status === filterStatus);

	const getInvoice = (id?: string) => invoices.find((inv) => inv.id === id);

	const calcTotal = (items: Invoice["items"]) =>
		items.reduce((sum, item) => sum + item.total, 0);

	const createInvoice = (
		data: Omit<Invoice, "id" | "createdAt" | "paymentDue" | "total" | "status">,
		status: InvoiceStatus,
	) => {
		const createdAt = getTodayISO();
		const paymentDue = addDays(createdAt, data.paymentTerms);
		const newInvoice: Invoice = {
			...data,
			id: generateId(),
			createdAt,
			paymentDue,
			status,
			total: calcTotal(data.items),
		};
		setInvoices((prev) => [newInvoice, ...prev]);
	};

	const updateInvoice = (
		id: string,
		data: Omit<Invoice, "id" | "createdAt" | "paymentDue" | "total" | "status">,
	) => {
		setInvoices((prev) =>
			prev.map((inv) => {
				if (inv.id !== id) return inv;
				const paymentDue = addDays(inv.createdAt, data.paymentTerms);
				return {
					...inv,
					...data,
					paymentDue,
					total: calcTotal(data.items),
				};
			}),
		);
	};

	const deleteInvoice = (id: string) => {
		setInvoices((prev) => prev.filter((inv) => inv.id !== id));
	};

	const markAsPaid = (id: string) => {
		setInvoices((prev) =>
			prev.map((inv) => (inv.id === id ? { ...inv, status: "paid" } : inv)),
		);
	};

	return (
		<InvoiceContext.Provider
			value={{
				invoices,
				filteredInvoices,
				filterStatus,
				setFilterStatus,
				getInvoice,
				createInvoice,
				updateInvoice,
				deleteInvoice,
				markAsPaid,
			}}
		>
			{children}
		</InvoiceContext.Provider>
	);
};

export const useInvoices = (): InvoiceContextType => {
	const context = useContext(InvoiceContext);
	if (!context)
		throw new Error("useInvoices must be used within InvoiceProvider");
	return context;
};
