import { useEffect, useRef } from "react";
import { useInvoices } from "../../context/InvoiceContext";
import { useInvoiceForm } from "../../hooks/useInvoiceForm";
import type { Invoice } from "../../types/invoice";
import AddressFields from "./../invoice_form/AddressFields";
import InvoiceFormFooter from "./../invoice_form/InvoiceFormFooter";
import InvoiceItemList from "./../invoice_form/InvoiceItemList";
import PaymentTermsDropdown from "./../invoice_form/PaymentTermsDrop";
import FormField from "./../ui/FormField";
import styles from "./InvoiceForm.module.css";

interface InvoiceFormProps {
	invoice?: Invoice;
	onClose: () => void;
}

export default function InvoiceForm({ invoice, onClose }: InvoiceFormProps) {
	const { createInvoice, updateInvoice } = useInvoices();
	const isEditing = !!invoice;
	const drawerRef = useRef<HTMLDivElement>(null);

	const {
		formData,
		isDropdownOpen,
		setIsDropdownOpen,
		updateField,
		updateAddress,
		updateItem,
		addItem,
		removeItem,
		validate,
		getFieldError,
	} = useInvoiceForm(invoice);

	useEffect(() => {
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = "";
		};
	}, []);

	useEffect(() => {
		const handleKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
		};
		document.addEventListener("keydown", handleKey);
		return () => document.removeEventListener("keydown", handleKey);
	}, [onClose]);

	const handleSubmit = (status: "pending" | "draft") => {
		if (status === "pending" && !validate()) return;
		isEditing
			? updateInvoice(invoice.id, formData)
			: createInvoice(formData, status);
		onClose();
	};

	return (
		<>
			<div className={styles.overlay} onClick={onClose} aria-hidden="true" />

			<div
				ref={drawerRef}
				role="dialog"
				aria-modal="true"
				aria-label={isEditing ? `Edit Invoice #${invoice.id}` : "New Invoice"}
				className={styles.drawer}
			>
				<div className={styles.scrollBody}>
					<h2 className={styles.formTitle}>
						{isEditing ? (
							<>
								Edit <span>#</span>
								{invoice.id}
							</>
						) : (
							"New Invoice"
						)}
					</h2>

					{/* Bill From */}
					<div className={styles.section}>
						<p className={styles.sectionTitle}>Bill From</p>
						<AddressFields
							owner="sender"
							street={formData.senderAddress.street}
							city={formData.senderAddress.city}
							postCode={formData.senderAddress.postCode}
							country={formData.senderAddress.country}
							getFieldError={getFieldError}
							onChange={updateAddress}
						/>
					</div>

					{/* Bill To */}
					<div className={styles.section}>
						<p className={styles.sectionTitle}>Bill To</p>
						<div className={styles.fieldGroup}>
							<FormField
								label="Client's Name"
								id="client-name"
								error={getFieldError("clientName")}
							>
								<input
									id="client-name"
									type="text"
									value={formData.clientName}
									onChange={(e) => updateField("clientName", e.target.value)}
									className={`${styles.input} ${getFieldError("clientName") ? styles.inputError : ""}`}
									aria-label="Client name"
								/>
							</FormField>

							<FormField
								label="Client's Email"
								id="client-email"
								error={getFieldError("clientEmail")}
							>
								<input
									id="client-email"
									type="email"
									value={formData.clientEmail}
									onChange={(e) => updateField("clientEmail", e.target.value)}
									placeholder="e.g. email@example.com"
									className={`${styles.input} ${getFieldError("clientEmail") ? styles.inputError : ""}`}
									aria-label="Client email"
								/>
							</FormField>

							<AddressFields
								owner="client"
								street={formData.clientAddress.street}
								city={formData.clientAddress.city}
								postCode={formData.clientAddress.postCode}
								country={formData.clientAddress.country}
								getFieldError={getFieldError}
								onChange={updateAddress}
							/>
						</div>
					</div>

					<div className={styles.section}>
						<div className={styles.fieldGroup}>
							<FormField label="Payment Terms" id="payment-terms">
								<PaymentTermsDropdown
									value={formData.paymentTerms}
									isOpen={isDropdownOpen}
									onToggle={() => setIsDropdownOpen((p) => !p)}
									onChange={(value) => {
										updateField("paymentTerms", value);
										setIsDropdownOpen(false);
									}}
								/>
							</FormField>

							<FormField
								label="Project Description"
								id="project-description"
								error={getFieldError("description")}
							>
								<input
									id="project-description"
									type="text"
									value={formData.description}
									onChange={(e) => updateField("description", e.target.value)}
									placeholder="e.g. Graphic Design Service"
									className={`${styles.input} ${getFieldError("description") ? styles.inputError : ""}`}
									aria-label="Project description"
								/>
							</FormField>
						</div>
					</div>

					{/* Item List */}
					<InvoiceItemList
						items={formData.items}
						getFieldError={getFieldError}
						onChangeItem={updateItem}
						onAddItem={addItem}
						onRemoveItem={removeItem}
					/>
				</div>

				<InvoiceFormFooter
					isEditing={isEditing}
					onClose={onClose}
					onSubmit={handleSubmit}
				/>
			</div>
		</>
	);
}
