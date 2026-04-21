import styles from "./../invoice/InvoiceForm.module.css";

interface FormFieldProps {
	label: string;
	id: string;
	error?: string;
	className?: string;
	children: React.ReactNode;
}

export default function FormField({
	label,
	id,
	error,
	className = "",
	children,
}: FormFieldProps) {
	return (
		<div className={`${styles.field} ${className}`}>
			<div className={styles.fieldTop}>
				<label
					htmlFor={id}
					className={`${styles.label} ${error ? styles.labelError : ""}`}
				>
					{label}
				</label>
				{error && <span className={styles.errorMsg}>{error}</span>}
			</div>
			{children}
		</div>
	);
}
