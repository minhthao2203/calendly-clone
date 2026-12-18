// TÁC GIẢ: THÀNH VIÊN 1 — khu vực Header và điều hướng chính
import { useEffect, useState } from "react";
import styles from "./Header.module.scss";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["Sản phẩm", "#features"],
    ["Giải pháp", "#benefits"],
    ["Bảng giá", "#pricing"],
    ["FAQ", "#faq"],
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <div className={styles["header__inner"]}>
        <a className={styles["header__brand"]} href="#" aria-label="Calendy trang chủ">
          <span className={styles["header__brand-icon"]} aria-hidden="true">c</span>calendy
        </a>
        <button
          type="button"
          className={styles["header__toggle"]}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
        <nav
          className={`${styles["header__nav"]} ${menuOpen ? styles["header__nav--open"] : ""}`}
          aria-label="Điều hướng chính"
        >
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <div className={styles["header__mobile-actions"]}>
            <a href="#footer" className={styles["header__login"]} onClick={() => setMenuOpen(false)}>
              Đăng nhập
            </a>
            <a href="#pricing" className={styles["header__button"]} onClick={() => setMenuOpen(false)}>
              Bắt đầu miễn phí <span aria-hidden="true">→</span>
            </a>
          </div>
        </nav>
        <div className={styles["header__actions"]}>
          <a href="#footer" className={styles["header__login"]}>Đăng nhập</a>
          <a href="#pricing" className={styles["header__button"]}>
            Bắt đầu miễn phí <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </header>
  );
}