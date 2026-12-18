// TÁC GIẢ: THÀNH VIÊN 2 — khu vực Testimonials
import styles from "./Testimonials.module.scss";
const reviews = [
  { name: "Alex Morgan", role: "Product Designer", avatar: "avatar-1.svg", quote: "Việc chia sẻ lịch hẹn với khách hàng trở nên đơn giản hơn rất nhiều." },
  { name: "Sarah Johnson", role: "Marketing Lead", avatar: "avatar-2.svg", quote: "Tôi tiết kiệm được thời gian và có thể tập trung vào công việc chính." },
  { name: "David Lee", role: "Team Manager", avatar: "avatar-3.svg", quote: "Một cách tổ chức lịch làm việc rõ ràng, gọn gàng cho cả nhóm." }
];
export default function Testimonials() {
  return (
    <section className={styles.testimonials} id="testimonials">
      <div className={styles["testimonials__inner"]}>
        <div className={styles["testimonials__heading"]}><span>CHIA SẺ TỪ NGƯỜI DÙNG</span><h2>Được yêu thích bởi những người trân trọng thời gian</h2></div>
        <div className={styles["testimonials__grid"]}>
          {reviews.map((r) => <article className={styles["testimonials__card"]} key={r.name}>
            <div className={styles["testimonials__stars"]}>★★★★★</div>
            <p className={styles["testimonials__quote"]}>“{r.quote}”</p>
            <div className={styles["testimonials__person"]}><img src={`./images/${r.avatar}`} alt="" /><div><b>{r.name}</b><small>{r.role}</small></div></div>
          </article>)}
        </div>
        <p className={styles["testimonials__disclaimer"]}>Nhân vật và nhận xét trong bản demo là nội dung minh họa.</p>
      </div>
    </section>
  );
}