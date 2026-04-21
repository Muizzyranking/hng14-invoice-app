import styles from "./../invoice/InvoiceForm.module.css";
import Button from "../ui/Button";

interface InvoiceFormFooterProps {
	isEditing: boolean;
	onClose: () => void;
	onSubmit: (status: "pending" | "draft") => void;
}

export default function InvoiceFormFooter({
	isEditing,
	onClose,
	onSubmit,
}: InvoiceFormFooterProps) {
	if (isEditing) {
		return (
			<div className={styles.footer}>
				<div className={styles.footerEdit}>
					<Button variant="secondary" onClick={onClose}>
						Cancel
					</Button>
					<Button variant="primary" onClick={() => onSubmit("pending")}>
						Save Changes
					</Button>
				</div>
			</div>
		);
	}

	return (
		<div className={styles.footer}>
			<div className={styles.footerNew}>
				<Button variant="secondary" onClick={onClose}>
					Discard
				</Button>
				<div className={styles.footerRight}>
					<Button variant="draft" onClick={() => onSubmit("draft")}>
						Save as Draft
					</Button>
					<Button variant="primary" onClick={() => onSubmit("pending")}>
						Save & Send
					</Button>
				</div>
			</div>
		</div>
	);
}
