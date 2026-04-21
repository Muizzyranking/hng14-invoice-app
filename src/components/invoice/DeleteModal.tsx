import Button from "../ui/Button";
import Modal from "../ui/Modal";
import styles from "./DeleteModal.module.css";

interface DeleteModalProps {
	isOpen: boolean;
	invoiceId: string;
	onConfirm: () => void;
	onCancel: () => void;
}

const DeleteModal = ({
	isOpen,
	invoiceId,
	onConfirm,
	onCancel,
}: DeleteModalProps) => {
	return (
		<Modal isOpen={isOpen} onClose={onCancel}>
			<h2 className={styles.title}>Confirm Deletion</h2>
			<p className={styles.message}>
				Are you sure you want to delete invoice <strong>#{invoiceId}</strong>?
				This action cannot be undone.
			</p>
			<div className={styles.actions}>
				<Button variant="secondary" onClick={onCancel}>
					Cancel
				</Button>
				<Button variant="danger" onClick={onConfirm}>
					Delete
				</Button>
			</div>
		</Modal>
	);
};

export default DeleteModal;
