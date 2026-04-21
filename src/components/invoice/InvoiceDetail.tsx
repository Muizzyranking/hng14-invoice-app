import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useInvoices } from "../../context/InvoiceContext";
import formatCurrency from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";
import Button from "../ui/Button";
import { ChevronLeft } from "../ui/Icons";
import StatusBadge from "../ui/StatusBadge";
import DeleteModal from "./DeleteModal";
import styles from "./InvoiceDetail.module.css";
import InvoiceForm from "./InvoiceForm";

const InvoiceDetail = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const { getInvoice, deleteInvoice, markAsPaid } = useInvoices();
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const [isEditOpen, setIsEditOpen] = useState(false);

	const invoice = getInvoice(id);

	if (!invoice) {
		return (
			<div className={styles.notFound}>
				<p className={styles.notFoundText}>Invoice not found.</p>
				<Button variant="primary" onClick={() => navigate("/")}>
					Go Back
				</Button>
			</div>
		);
	}

	const handleDelete = () => {
		deleteInvoice(invoice.id);
		navigate("/");
	};

	return (
		<div className={styles.page}>
			<button
				type="button"
				className={styles.backBtn}
				onClick={() => navigate("/")}
			>
				<ChevronLeft />
				Go back
			</button>

			<div className={styles.statusBar}>
				<div className={styles.statusLeft}>
					<span className={styles.statusLabel}>Status</span>
					<StatusBadge status={invoice.status} />
				</div>
				<div className={styles.statusActions}>
					{invoice.status !== "paid" && (
						<Button variant="edit" onClick={() => setIsEditOpen(true)}>
							Edit
						</Button>
					)}
					<Button variant="danger" onClick={() => setIsDeleteOpen(true)}>
						Delete
					</Button>
					{invoice.status === "pending" && (
						<Button variant="primary" onClick={() => markAsPaid(invoice.id)}>
							Mark as Paid
						</Button>
					)}
				</div>
			</div>

			<div className={styles.body}>
				<div className={styles.topInfo}>
					<div>
						<p className={styles.invoiceId}>
							<span>#</span>
							{invoice.id}
						</p>
						<p className={styles.invoiceDesc}>{invoice.description}</p>
					</div>
					<address
						className={styles.senderAddress}
						style={{ fontStyle: "normal" }}
					>
						<span>{invoice.senderAddress.street}</span>
						<br />
						<span>{invoice.senderAddress.city}</span>
						<br />
						<span>{invoice.senderAddress.postCode}</span>
						<br />
						<span>{invoice.senderAddress.country}</span>
					</address>
				</div>

				<div className={styles.metaGrid}>
					<div className={styles.metaItem}>
						<p className={styles.metaLabel}>Invoice Date</p>
						<p className={styles.metaValue}>{formatDate(invoice.createdAt)}</p>
						<p className={styles.metaLabel} style={{ marginTop: "24px" }}>
							Payment Due
						</p>
						<p className={styles.metaValue}>{formatDate(invoice.paymentDue)}</p>
					</div>
					<div className={styles.metaItem}>
						<p className={styles.metaLabel}>Bill To</p>
						<p className={styles.metaValue}>{invoice.clientName}</p>
						<p className={styles.metaAddress}>
							{invoice.clientAddress.street}
							<br />
							{invoice.clientAddress.city}
							<br />
							{invoice.clientAddress.postCode}
							<br />
							{invoice.clientAddress.country}
						</p>
					</div>
					<div className={styles.metaItem}>
						<p className={styles.metaLabel}>Sent To</p>
						<p className={styles.metaValue}>{invoice.clientEmail}</p>
					</div>
				</div>

				<div className={styles.itemsTable}>
					<div className={styles.itemsBody}>
						<div className={styles.tableHeader}>
							<span>Item Name</span>
							<span>QTY.</span>
							<span>Price</span>
							<span>Total</span>
						</div>

						{invoice.items.map((item) => (
							<div key={item.id}>
								<div className={styles.itemRow}>
									<div className={styles.itemLeft}>
										<p className={styles.itemName}>{item.name}</p>
										<p className={styles.itemQtyPrice}>
											{item.quantity} x {formatCurrency(item.price)}
										</p>
									</div>
									<p className={styles.itemTotal}>
										{formatCurrency(item.total)}
									</p>
								</div>

								<div className={styles.itemRowDesktop}>
									<p className={styles.itemName}>{item.name}</p>
									<p className={styles.itemQty}>{item.quantity}</p>
									<p className={styles.itemPrice}>
										{formatCurrency(item.price)}
									</p>
									<p className={styles.itemTotal}>
										{formatCurrency(item.total)}
									</p>
								</div>
							</div>
						))}
					</div>

					<div className={styles.grandTotal}>
						<p className={styles.grandTotalLabel}>Amount Due</p>
						<p className={styles.grandTotalAmount}>
							{formatCurrency(invoice.total)}
						</p>
					</div>
				</div>
			</div>

			<div className={styles.mobileActions}>
				{invoice.status !== "paid" && (
					<Button variant="edit" onClick={() => setIsEditOpen(true)}>
						Edit
					</Button>
				)}
				<Button variant="danger" onClick={() => setIsDeleteOpen(true)}>
					Delete
				</Button>
				{invoice.status === "pending" && (
					<Button variant="primary" onClick={() => markAsPaid(invoice.id)}>
						Mark as Paid
					</Button>
				)}
			</div>

			<DeleteModal
				isOpen={isDeleteOpen}
				invoiceId={invoice.id}
				onConfirm={handleDelete}
				onCancel={() => setIsDeleteOpen(false)}
			/>

			{isEditOpen && (
				<InvoiceForm invoice={invoice} onClose={() => setIsEditOpen(false)} />
			)}
		</div>
	);
};

export default InvoiceDetail;
