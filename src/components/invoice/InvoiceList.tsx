import { useState } from "react";
import { useInvoices } from "../../context/InvoiceContext";
import FilterDropdown from "../filter/FilterDropdown";
import { EmptyIllustration, PlusIcon } from "../ui/Icons";
import InvoiceCard from "./InvoiceCard";
import InvoiceForm from "./InvoiceForm";
import styles from "./InvoiceList.module.css";

const InvoiceList = () => {
	const { filteredInvoices, filterStatus } = useInvoices();
	const [isFormOpen, setIsFormOpen] = useState(false);

	const getSubtitle = () => {
		const count = filteredInvoices.length;
		if (count === 0) return "No invoices";
		if (filterStatus === "all")
			return `${count} invoice${count !== 1 ? "s" : ""}`;
		return `${count} ${filterStatus} invoice${count !== 1 ? "s" : ""}`;
	};

	return (
		<div className={styles.page}>
			{/* Header */}
			<div className={styles.header}>
				<div className={styles.heading}>
					<h1 className={styles.title}>Invoices</h1>
					<p className={styles.subtitle}>{getSubtitle()}</p>
				</div>
				<div className={styles.controls}>
					<FilterDropdown />
					<button
						type="button"
						className={styles.newBtn}
						onClick={() => setIsFormOpen(true)}
						aria-label="Create new invoice"
					>
						<span className={styles.plusIcon}>
							<PlusIcon />
						</span>
						<span className={styles.btnLabel}>New Invoice</span>
						<span className="mobile-only">New</span>
					</button>
				</div>
			</div>

			{/* List or Empty */}
			{filteredInvoices.length === 0 ? (
				<div className={styles.empty}>
					<EmptyIllustration />
					<div className={styles.emptyText}>
						<h2 className={styles.emptyTitle}>There is nothing here</h2>
						<p className={styles.emptyDesc}>
							Create an invoice by clicking the <strong>New Invoice</strong>{" "}
							button and get started
						</p>
					</div>
				</div>
			) : (
				<div className={styles.list}>
					{filteredInvoices.map((invoice) => (
						<InvoiceCard key={invoice.id} invoice={invoice} />
					))}
				</div>
			)}

			{/* Form drawer */}
			{isFormOpen && <InvoiceForm onClose={() => setIsFormOpen(false)} />}
		</div>
	);
};

export default InvoiceList;
