// CSS
import styles from "./ContactItem.module.css";

const ContactItem = ({
  data: { name, lastname, email, phone, id },
  askDelete,
  askEdit,
  deleteAll,
  selected,
  onSelectToggle,
}) => {
  return (
    <div className={styles.contactsBox}>
      <p className={styles.family}>
        <span>{`${name} ${lastname}`}</span>
      </p>
      <p className={styles.email}>{email}</p>
      <p className={styles.phone}>{phone}</p>

      {deleteAll ? (
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onSelectToggle(id)}
        />
      ) : (
        <div className={styles.btns}>
          <button className={styles.deleteBtn} onClick={() => askDelete(id)}>
            حذف
          </button>
          <button onClick={() => askEdit(id)} className={styles.editBtn}>
            ویرایش
          </button>
        </div>
      )}
    </div>
  );
};

export default ContactItem;
