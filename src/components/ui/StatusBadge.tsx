import type { InvoiceStatus } from "../../types/invoice";
import styles from "./StatusBadge.module.css";

interface StatusBadgeProps {
	status: InvoiceStatus;
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
	return (
		<div className={`${styles.badge} ${styles[status]}`}>
			<span className={styles.dot} />
			{status.charAt(0).toUpperCase() + status.slice(1)}
		</div>
	);
};

export default StatusBadge;
