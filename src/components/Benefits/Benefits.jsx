// TÁC GIẢ: THÀNH VIÊN 2 — khu vực Benefits
import styles from "./Benefits.module.scss";
const points = ["Giảm thời gian trao đổi để tìm lịch trống", "Chủ động kiểm soát lịch làm việc mỗi ngày", "Tạo trải nghiệm chuyên nghiệp cho người đặt lịch"];
export default function Benefits() {
  return (
    <section className={styles.benefits} id="benefits">
      <div className={styles["benefits__inner"]}>
        <div className={styles["benefits__visual"]}><img src="./images/benefit-team.svg" alt="Nhóm làm việc cùng quản lý lịch hẹn" /></div>
        <div className={styles["benefits__content"]}>
          <span className={styles["benefits__eyebrow"]}>THỜI GIAN LÀ TÀI SẢN</span>
          <h2 className={styles["benefits__title"]}>Làm việc thông minh hơn, không phải vất vả hơn.</h2>
          <p className={styles["benefits__text"]}>Tập trung vào công việc quan trọng thay vì phải liên tục sắp xếp lại lịch trình.</p>
          <ul className={styles["benefits__list"]}>{points.map((p) => <li key={p}><span>✓</span>{p}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}