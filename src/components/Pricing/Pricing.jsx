// TÁC GIẢ: THÀNH VIÊN 2 — khu vực Pricing, có chuyển đổi chu kỳ demo
import { useState } from "react";
import styles from "./Pricing.module.scss";
const plans = [
  { name: "Free", description: "Dành cho nhu cầu cá nhân", monthly: 0, features: ["Một loại lịch hẹn", "Kết nối lịch cơ bản", "Trang đặt lịch cá nhân"], featured: false },
  { name: "Standard", description: "Dành cho người làm việc độc lập", monthly: 12, features: ["Nhiều loại lịch hẹn", "Nhắc lịch tự động", "Tích hợp công cụ phổ biến"], featured: true },
  { name: "Teams", description: "Dành cho nhóm cộng tác", monthly: 20, features: ["Tính năng Standard", "Phân phối lịch nhóm", "Quản lý cộng tác viên"], featured: false }
];
export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <section className={styles.pricing} id="pricing">
      <div className={styles["pricing__inner"]}>
        <div className={styles["pricing__heading"]}><span>BẢNG GIÁ THAM KHẢO</span><h2>Chọn gói phù hợp với bạn</h2><p>Bắt đầu miễn phí và nâng cấp khi nhu cầu phát triển.</p>
          <div className={styles["pricing__toggle"]} role="group" aria-label="Chu kỳ thanh toán">
            <button
              type="button"
              aria-pressed={!yearly}
              className={!yearly ? styles["pricing__toggle--active"] : ""}
              onClick={() => setYearly(false)}
            >
              Hàng tháng
            </button>
            <button
              type="button"
              aria-pressed={yearly}
              className={yearly ? styles["pricing__toggle--active"] : ""}
              onClick={() => setYearly(true)}
            >
              Hàng năm <i>Tiết kiệm</i>
            </button>
          </div>
        </div>
        <div className={styles["pricing__grid"]}>
          {plans.map((plan) => (
            <article className={`${styles["pricing__card"]} ${plan.featured ? styles["pricing__card--featured"] : ""}`} key={plan.name}>
              {plan.featured && <span className={styles["pricing__popular"]}>PHỔ BIẾN</span>}
              <h3>{plan.name}</h3>
              <p className={styles["pricing__description"]}>{plan.description}</p>
              <div className={styles["pricing__price"]}>
                <strong>${yearly && plan.monthly ? plan.monthly * 10 : plan.monthly}</strong>
                <span>/ người / {yearly ? "năm" : "tháng"}</span>
              </div>
              <a className={styles["pricing__button"]} href="#footer">Chọn gói</a>
              <p className={styles["pricing__includes"]}>Bao gồm:</p>
              <ul>{plan.features.map((f) => <li key={f}>✓ <span>{f}</span></li>)}</ul>
            </article>
          ))}
        </div>
        <p className={styles["pricing__note"]}>Giá và tính năng chỉ dùng để minh họa bài tập, không phải bảng giá chính thức của Calendly.</p>
      </div>
    </section>
  );
}