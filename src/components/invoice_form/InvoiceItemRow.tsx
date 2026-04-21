import styles from "./../invoice/InvoiceForm.module.css";
import { TrashIcon } from "../ui/Icons";

interface InvoiceItem {
	id: string;
	name: string;
	quantity: number;
	price: number;
	total: number;
}

const formatCurrency = (amount: number) =>
	new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(
		amount,
	);

interface InvoiceItemRowProps {
	item: InvoiceItem;
	index: number;
	getFieldError: (key: string) => string | undefined;
	onChange: (
		index: number,
		field: keyof InvoiceItem,
		value: string | number,
	) => void;
	onRemove: (index: number) => void;
}

export default function InvoiceItemRow({
	item,
	index,
	getFieldError,
	onChange,
	onRemove,
}: InvoiceItemRowProps) {
	return (
		<div className={styles.itemRow}>
			{/* Name */}
			<div className={styles.itemNameField}>
				<div className={styles.fieldTop}>
					<label className={styles.label} htmlFor={`item-name-${index}`}>
						Item Name
					</label>
					{getFieldError(`items.${index}.name`) && (
						<span className={styles.errorMsg}>
							{getFieldError(`items.${index}.name`)}
						</span>
					)}
				</div>
				<input
					id={`item-name-${index}`}
					type="text"
					value={item.name}
					onChange={(e) => onChange(index, "name", e.target.value)}
					className={`${styles.input} ${
						getFieldError(`items.${index}.name`) ? styles.inputError : ""
					}`}
					aria-label={`Item ${index + 1} name`}
				/>
			</div>

			{/* Qty / Price / Total / Delete */}
			<div className={styles.itemBottomRow}>
				<div className={styles.field}>
					<label className={styles.label} htmlFor={`item-quantity-${index}`}>
						Qty.
					</label>
					<input
						id={`item-quantity-${index}`}
						type="number"
						min={1}
						value={item.quantity}
						onChange={(e) =>
							onChange(index, "quantity", Number(e.target.value))
						}
						className={`${styles.input} ${
							getFieldError(`items.${index}.quantity`) ? styles.inputError : ""
						}`}
						style={{ textAlign: "center" }}
						aria-label={`Item ${index + 1} quantity`}
					/>
				</div>

				<div className={styles.field}>
					<label className={styles.label} htmlFor={`item-price-${index}`}>
						Price
					</label>
					<input
						id={`item-price-${index}`}
						type="number"
						min={0}
						step={0.01}
						value={item.price}
						onChange={(e) => onChange(index, "price", Number(e.target.value))}
						className={`${styles.input} ${
							getFieldError(`items.${index}.price`) ? styles.inputError : ""
						}`}
						aria-label={`Item ${index + 1} price`}
					/>
				</div>

				<div className={styles.itemTotalWrapper}>
					<span className={styles.itemTotalLabel}>Total</span>
					<span className={styles.itemTotalValue}>
						{formatCurrency(item.total)}
					</span>
				</div>

				<button
					type="button"
					className={styles.deleteItemBtn}
					onClick={() => onRemove(index)}
					aria-label={`Remove item ${index + 1}`}
				>
					<TrashIcon />
				</button>
			</div>
		</div>
	);
}
