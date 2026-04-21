import styles from "./../invoice/InvoiceForm.module.css";
import InvoiceItemRow from "./InvoiceItemRow";

interface InvoiceItem {
	id: string;
	name: string;
	quantity: number;
	price: number;
	total: number;
}

interface InvoiceItemListProps {
	items: InvoiceItem[];
	getFieldError: (key: string) => string | undefined;
	onChangeItem: (
		index: number,
		field: keyof InvoiceItem,
		value: string | number,
	) => void;
	onAddItem: () => void;
	onRemoveItem: (index: number) => void;
}

export default function InvoiceItemList({
	items,
	getFieldError,
	onChangeItem,
	onAddItem,
	onRemoveItem,
}: InvoiceItemListProps) {
	const itemsError = getFieldError("items");

	return (
		<div className={styles.itemsSection}>
			<h3 className={styles.itemsSectionTitle}>Item List</h3>

			{itemsError && <p className={styles.itemsError}>{itemsError}</p>}

			{items.length > 0 && (
				<div className={styles.itemsTableHeader}>
					<span>Item Name</span>
					<span>Qty.</span>
					<span>Price</span>
					<span>Total</span>
					<span />
				</div>
			)}

			<div>
				{items.map((item, index) => (
					<InvoiceItemRow
						key={item.id}
						item={item}
						index={index}
						getFieldError={getFieldError}
						onChange={onChangeItem}
						onRemove={onRemoveItem}
					/>
				))}
			</div>

			<button type="button" className={styles.addItemBtn} onClick={onAddItem}>
				+ Add New Item
			</button>
		</div>
	);
}
