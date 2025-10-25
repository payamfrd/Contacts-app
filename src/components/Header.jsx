import styles from "./Header.module.css";
const Header = () => {
  return (
    <div className={styles.container}>
      <h1>مخاطبین من</h1>
      <p>به راحتی مخاطبین خود را اضاف ،ویرایش یا حذف کنید.</p>
    </div>
  );
};

export default Header;
