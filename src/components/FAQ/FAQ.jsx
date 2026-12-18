// TÁC GIẢ: THÀNH VIÊN 2 — khu vực FAQ với accordion tương tác
import { useState } from "react";
import styles from "./FAQ.module.scss";
const questions = [
  ["Calendy là gì?", "Đây là giao diện demo giúp minh họa cách một nền tảng chia sẻ lịch hẹn có thể hoạt động."],
  ["Tôi có cần tạo tài khoản để xem demo không?", "Không. Bạn có thể xem và tương tác với các thành phần giao diện ngay trên trang."],
  ["Trang này có gửi lời mời họp thật không?", "Chưa. Đây là bài tập clone giao diện, chưa kết nối dịch vụ lịch hoặc email."],
  ["Tôi có thể xem trang trên điện thoại không?", "Có. Bố cục được thiết kế responsive cho máy tính, máy tính bảng và điện thoại."],
  ["Làm sao để bắt đầu?", "Chọn nút bắt đầu miễn phí hoặc xem các gói demo ở khu vực bảng giá."]
];
export default function FAQ() {
  const [opened, setOpened] = useState(0);
  return (
    <section className={styles.faq} id="faq">
      <div className={styles["faq__inner"]}>
        <div className={styles["faq__heading"]}><span>BẠN ĐANG THẮC MẮC?</span><h2>Câu hỏi thường gặp</h2><p>Một vài thông tin giúp bạn hiểu rõ hơn về bản demo.</p></div>
        <div className={styles["faq__list"]}>
          {questions.map(([q, a], index) => <article className={styles["faq__item"]} key={q}>
            <button type="button" className={styles["faq__question"]} onClick={() => setOpened(opened === index ? -1 : index)} aria-expanded={opened === index}>{q}<span aria-hidden="true">{opened === index ? "−" : "+"}</span></button>
            {opened === index && <p className={styles["faq__answer"]}>{a}</p>}
          </article>)}
        </div>
      </div>
    </section>
  );
}