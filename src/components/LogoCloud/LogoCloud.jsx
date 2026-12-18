// TÁC GIẢ: THÀNH VIÊN 1 — dải logo đối tác minh họa
import styles from "./LogoCloud.module.scss";
const logos = ["Dropbox", "Google", "HubSpot", "zoom", "Atlassian"];
export default function LogoCloud() {
  return (
    <section className={styles["logo-cloud"]}>
      <div className={styles["logo-cloud__inner"]}>
        <p className={styles["logo-cloud__caption"]}>ĐƯỢC TIN DÙNG BỞI CÁC NHÓM LÀM VIỆC HIỆN ĐẠI</p>
        <div className={styles["logo-cloud__list"]}>
          {logos.map((logo) => <span key={logo} className={styles["logo-cloud__item"]}>{logo}</span>)}
        </div>
      </div>
    </section>
  );
}