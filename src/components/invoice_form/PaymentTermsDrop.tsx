import styles from "./../invoice/InvoiceForm.module.css";
import { ChevronIcon } from "../ui/Icons";

export const paymentTermsOptions = [
	{ label: "Net 1 Day", value: 1 },
	{ label: "Net 7 Days", value: 7 },
	{ label: "Net 14 Days", value: 14 },
	{ label: "Net 30 Days", value: 30 },
];

interface PaymentTermsDropdownProps {
	value: number;
	isOpen: boolean;
	onToggle: () => void;
	onChange: (value: number) => void;
}

export default function PaymentTermsDropdown({
	value,
	isOpen,
	onToggle,
	onChange,
}: PaymentTermsDropdownProps) {
	const selectedLabel = paymentTermsOptions.find(
		(o) => o.value === value,
	)?.label;

	return (
		<div className={styles.dropdownWrapper}>
			<button
				type="button"
				className={styles.dropdownTrigger}
				onClick={onToggle}
				aria-haspopup="listbox"
				aria-expanded={isOpen}
			>
				<span>{selectedLabel}</span>
				<ChevronIcon isOpen={isOpen} />
			</button>

			{isOpen && (
				<div
					className={styles.dropdownMenu}
					role="listbox"
					id="payment-terms-options"
				>
					{paymentTermsOptions.map((option) => (
						<button
							key={option.value}
							type="button"
							role="option"
							aria-selected={value === option.value}
							className={`${styles.dropdownOption} ${
								value === option.value ? styles.dropdownOptionSelected : ""
							}`}
							onClick={() => onChange(option.value)}
						>
							{option.label}
						</button>
					))}
				</div>
			)}
		</div>
	);
}
