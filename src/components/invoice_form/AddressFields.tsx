import styles from "./../invoice/InvoiceForm.module.css";
import FormField from "./../ui/FormField";

type AddressOwner = "sender" | "client";

export interface AddressFieldsProps {
	owner: AddressOwner;
	street: string;
	city: string;
	postCode: string;
	country: string;
	getFieldError: (key: string) => string | undefined;
	onChange: (
		owner: AddressOwner,
		field: "street" | "city" | "postCode" | "country",
		value: string,
	) => void;
}

export default function AddressFields({
	owner,
	street,
	city,
	postCode,
	country,
	getFieldError,
	onChange,
}: AddressFieldsProps) {
	const prefix = owner === "sender" ? "senderAddress" : "clientAddress";
	const idPrefix = owner === "sender" ? "sender" : "client";

	return (
		<div className={styles.fieldGroup}>
			<FormField
				label="Street Address"
				id={`${idPrefix}-street`}
				error={getFieldError(`${prefix}.street`)}
			>
				<input
					id={`${idPrefix}-street`}
					type="text"
					value={street}
					onChange={(e) => onChange(owner, "street", e.target.value)}
					className={`${styles.input} ${getFieldError(`${prefix}.street`) ? styles.inputError : ""}`}
					aria-label={`${owner === "sender" ? "Sender" : "Client"} street address`}
				/>
			</FormField>

			<div className={styles.grid3}>
				<FormField
					label="City"
					id={`${idPrefix}-city`}
					error={getFieldError(`${prefix}.city`)}
				>
					<input
						id={`${idPrefix}-city`}
						type="text"
						value={city}
						onChange={(e) => onChange(owner, "city", e.target.value)}
						className={`${styles.input} ${getFieldError(`${prefix}.city`) ? styles.inputError : ""}`}
						aria-label={`${owner === "sender" ? "Sender" : "Client"} city`}
					/>
				</FormField>

				<FormField
					label="Post Code"
					id={`${idPrefix}-postcode`}
					error={getFieldError(`${prefix}.postCode`)}
				>
					<input
						id={`${idPrefix}-postcode`}
						type="text"
						value={postCode}
						onChange={(e) => onChange(owner, "postCode", e.target.value)}
						className={`${styles.input} ${getFieldError(`${prefix}.postCode`) ? styles.inputError : ""}`}
						aria-label={`${owner === "sender" ? "Sender" : "Client"} post code`}
					/>
				</FormField>

				<FormField
					label="Country"
					id={`${idPrefix}-country`}
					error={getFieldError(`${prefix}.country`)}
					className={styles.spanFull}
				>
					<input
						id={`${idPrefix}-country`}
						type="text"
						value={country}
						onChange={(e) => onChange(owner, "country", e.target.value)}
						className={`${styles.input} ${getFieldError(`${prefix}.country`) ? styles.inputError : ""}`}
						aria-label={`${owner === "sender" ? "Sender" : "Client"} country`}
					/>
				</FormField>
			</div>
		</div>
	);
}
