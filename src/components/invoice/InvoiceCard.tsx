import { useNavigate } from "react-router-dom";
import type { Invoice } from "../../types/invoice";
import { formatDate } from "../../utils/formatDate";
import { ChevronRight } from "../ui/Icons";
import StatusBadge from "../ui/StatusBadge";
import styles from "./InvoiceCard.module.css";

interface InvoiceCardProps {
	invoice: Invoice;
}

const InvoiceCard = ({ invoice }: InvoiceCardProps) => {
	const navigate = useNavigate();

	const formattedTotal = new Intl.NumberFormat("en-GB", {
		style: "currency",
		currency: "GBP",
	}).format(invoice.total);

	return (
		<button
			type="button"
			className={styles.card}
			onClick={() => navigate(`/invoices/${invoice.id}`)}
			aria-label={`View invoice ${invoice.id}`}
		>
			<p className={styles.id}>
				<span>#</span>
				{invoice.id}
			</p>
			<p className={styles.clientName}>{invoice.clientName}</p>
			<p className={styles.due}>Due {formatDate(invoice.paymentDue)}</p>
			<p className={styles.total}>{formattedTotal}</p>
			<div className={styles.badgeWrapper}>
				<StatusBadge status={invoice.status} />
			</div>
			<div className={styles.chevron}>
				<ChevronRight />
			</div>
		</button>
	);
};

export default InvoiceCard;
