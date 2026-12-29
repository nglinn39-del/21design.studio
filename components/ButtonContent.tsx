import styles from "./Button.module.css";

/** Chữ và mũi tên. Mũi tên vẽ bằng nét: thân là một nét riêng để kéo dài được, đầu mũi tên trượt theo. */
function Face({ label, arrow }: { label: string; arrow: boolean }) {
  return (
    <>
      <span className={arrow ? styles.label : undefined}>{label}</span>
      {arrow && (
        <svg className={styles.arrow} width="14" height="12" viewBox="0 0 14 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path className={styles.stem} d="M1 6H13" />
          <path className={styles.head} d="M8.6 1.6L13 6L8.6 10.4" />
        </svg>
      )}
    </>
  );
}

/**
 * Ruột nút: mặt thường, và mặt hover nằm chồng khít bên trên. Hover thì mặt hover
 * mở dần từ trái sang phải, nên màu nền và màu chữ đổi đúng tại mép chạy qua.
 */
export function ButtonContent({ label, arrow = false }: { label: string; arrow?: boolean }) {
  return (
    <>
      <Face label={label} arrow={arrow} />
      <span className={styles.fill} aria-hidden="true"><Face label={label} arrow={arrow} /></span>
    </>
  );
}
