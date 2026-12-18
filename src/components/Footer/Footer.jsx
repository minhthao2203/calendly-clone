// TÁC GIẢ: THÀNH VIÊN 2 — khu vực Footer
import styles from "./Footer.module.scss";
const columns = [
  { title: "Sản phẩm", links: [["Tính năng", "#features"], ["Lợi ích", "#benefits"], ["Bảng giá", "#pricing"]] },
  { title: "Khám phá", links: [["Đánh giá", "#testimonials"], ["Câu hỏi thường gặp", "#faq"], ["Trang chủ", "#"]] },
  { title: "Liên hệ", links: [["Email", "mailto:hello@example.com"], ["Hỗ trợ", "mailto:hello@example.com"]] }
];
export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      <div className={styles["footer__inner"]}>
        <div className={styles["footer__top"]}>
          <div className={styles["footer__brand-area"]}><a href="#" className={styles["footer__brand"]}><span>c</span>calendy</a><p>Dành thời gian cho những điều quan trọng.</p></div>
          {columns.map((col) => <div className={styles["footer__column"]} key={col.title}><h3>{col.title}</h3>{col.links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</div>)}
        </div>
        <div className={styles["footer__bottom"]}><span>© 2026 Calendy Clone — Bài tập giao diện học tập.</span><span>Được xây dựng bằng React & SCSS Modules</span></div>
      </div>
    </footer>
  );
}