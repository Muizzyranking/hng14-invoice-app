import logoSvg from "../../assets/logo.svg";
import { useTheme } from "../../context/ThemeContext";
import { MoonIcon, SunIcon } from "../ui/Icons";
import styles from "./Sidebar.module.css";

const Sidebar = () => {
	const { isDark, toggleTheme } = useTheme();

	return (
		<aside className={styles.sidebar}>
			<div className={styles.logoWrapper}>
				<div className={styles.logoBottom} />
				<img src={logoSvg} alt="Invoice App Logo" className={styles.logo} />
			</div>

			<div className={styles.controls}>
				<button
					type="button"
					onClick={toggleTheme}
					className={styles.themeBtn}
					aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
				>
					{isDark ? <SunIcon /> : <MoonIcon />}
				</button>
				<div className={styles.divider} />
				<div className={styles.avatarWrapper}>
					<img
						src="https://i.pravatar.cc/40"
						alt="User avatar"
						className={styles.avatar}
					/>
				</div>
			</div>
		</aside>
	);
};

export default Sidebar;
