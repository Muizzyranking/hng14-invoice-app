import { useEffect, useRef, useState } from "react";
import { useInvoices } from "../../context/InvoiceContext";
import type { FilterStatus } from "../../types/invoice";
import { CheckIcon, ChevronIcon } from "../ui/Icons";
import styles from "./FilterDropdown.module.css";

const statuses: { label: string; value: FilterStatus }[] = [
	{ label: "Draft", value: "draft" },
	{ label: "Pending", value: "pending" },
	{ label: "Paid", value: "paid" },
];

const FilterDropdown = () => {
	const { filterStatus, setFilterStatus } = useInvoices();
	const [isOpen, setIsOpen] = useState(false);
	const wrapperRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (e: MouseEvent) => {
			if (
				wrapperRef.current &&
				!wrapperRef.current.contains(e.target as Node)
			) {
				setIsOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const handleToggle = (value: FilterStatus) => {
		setFilterStatus(filterStatus === value ? "all" : value);
	};

	return (
		<div ref={wrapperRef} className={styles.wrapper}>
			<button
				type="button"
				className={styles.trigger}
				onClick={() => setIsOpen((p) => !p)}
				aria-haspopup="listbox"
				aria-expanded={isOpen}
			>
				<span className="desktop-only">
					{filterStatus === "all"
						? "Filter by status"
						: `Filter: ${filterStatus}`}
				</span>
				<span className="mobile-only">Filter</span>
				<ChevronIcon isOpen={isOpen} />
			</button>

			{isOpen && (
				<div className={styles.dropdown} role="listbox">
					{statuses.map((status) => (
						<label key={status.value} className={styles.option}>
							<div className={styles.checkbox}>
								<input
									type="checkbox"
									checked={filterStatus === status.value}
									onChange={() => handleToggle(status.value)}
									aria-label={`Filter by ${status.label}`}
								/>
								<div
									className={`${styles.checkboxBox} ${filterStatus === status.value ? styles.checked : ""}`}
								>
									{filterStatus === status.value && <CheckIcon />}
								</div>
							</div>
							<span className={styles.label}>{status.label}</span>
						</label>
					))}
				</div>
			)}
		</div>
	);
};

export default FilterDropdown;
