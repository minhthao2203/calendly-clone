// TÁC GIẢ: THÀNH VIÊN 1 — khu vực Hero đầu trang
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles["hero__inner"]}>
        <div className={styles["hero__content"]}>
          <span className={styles["hero__eyebrow"]}><span /> LỊCH TRÌNH DỄ DÀNG HƠN</span>
          <h1 className={styles["hero__title"]}>Make time for <span>what matters.</span></h1>
          <p className={styles["hero__description"]}>Một lịch trình gọn gàng giúp bạn tập trung vào những cuộc gặp gỡ quan trọng. Chia sẻ thời gian rảnh và để mọi người tự chọn lịch phù hợp.</p>
          <div className={styles["hero__actions"]}>
            <a href="#pricing" className={styles["hero__button"]}>Bắt đầu miễn phí <span>→</span></a>
            <a href="#features" className={styles["hero__link"]}>Khám phá tính năng</a>
          </div>
          <p className={styles["hero__note"]}>Không cần thẻ thanh toán · Thiết lập chỉ trong vài phút</p>
        </div>
        <div className={styles["hero__visual"]}>
          <img className={styles["hero__illustration"]} src="./images/hero-calendar.svg" alt="Minh họa lịch đặt cuộc hẹn" />
          <div className={styles["hero__floating"]}><span className={styles["hero__check"]}>✓</span><span><b>Lịch hẹn đã xác nhận</b><small>Hôm nay · 10:30 AM</small></span></div>
        </div>
      </div>
    </section>
  );
}