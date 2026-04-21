import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary" | "danger" | "draft" | "edit";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	children: ReactNode;
}

const Button = ({
	variant = "primary",
	children,
	className = "",
	...props
}: ButtonProps) => {
	return (
		<button
			className={`${styles.btn} ${styles[variant]} ${className}`}
			{...props}
		>
			{children}
		</button>
	);
};

export default Button;
