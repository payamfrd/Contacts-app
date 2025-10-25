// CSS
import styles from "./Modal.module.css";

const Modal = ({ isOpen, title, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;
  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.modalBox}>
        {title && <h3>{title}</h3>}
        <p>{message}</p>
        <div className={styles.modalActions}>
          <button onClick={onConfirm}>بله</button>
          <button onClick={onCancel}>خیر</button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
