// TÁC GIẢ: THÀNH VIÊN 1 — khu vực Features
import styles from "./Features.module.scss";
const items = [
  { icon: "◷", title: "Đặt lịch dễ dàng", text: "Tạo trang lịch cá nhân và chia sẻ liên kết để mọi người chọn thời gian phù hợp.", image: "./images/feature-scheduling.svg" },
  { icon: "↗", title: "Tiết kiệm thời gian", text: "Giảm bớt email qua lại với quy trình xác nhận và nhắc lịch tự động.", image: "./images/feature-reminder.svg" },
  { icon: "⌘", title: "Kết nối công cụ", text: "Đưa lịch hẹn vào quy trình làm việc với các công cụ quen thuộc.", image: "./images/feature-integration.svg" }
];
export default function Features() {
  return (
    <section className={styles.features} id="features">
      <div className={styles["features__inner"]}>
        <div className={styles["features__heading"]}>
          <span className={styles["features__eyebrow"]}>MỌI THỨ Ở ĐÚNG CHỖ</span>
          <h2 className={styles["features__title"]}>Lên lịch đơn giản.<br /><span>Ngày làm việc hiệu quả.</span></h2>
          <p className={styles["features__intro"]}>Những công cụ nhỏ tạo nên khác biệt lớn trong cách bạn quản lý thời gian.</p>
        </div>
        <div className={styles["features__grid"]}>
          {items.map((item) => (
            <article className={styles["features__card"]} key={item.title}>
              <img className={styles["features__image"]} src={item.image} alt="" />
              <div className={styles["features__icon"]}>{item.icon}</div>
              <h3 className={styles["features__card-title"]}>{item.title}</h3>
              <p className={styles["features__card-text"]}>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}