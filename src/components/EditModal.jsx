import { useState, useEffect, useRef } from "react";

// CSS
import styles from "./EditModal.module.css";

const EditModal = ({ contact, onSave, onCancel }) => {
  const [local, setLocal] = useState({
    id: "",
    name: "",
    lastname: "",
    email: "",
    phone: "",
  });
  const [error, setError] = useState("");

  const inputRef = useRef(null);

  useEffect(() => {
    if (contact) {
      setLocal({ ...contact });
      setError("");
      inputRef.current?.focus();
    }
  }, [contact]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocal((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!local.name || !local.lastname || !local.email || !local.phone) {
      setError("لطفا تمام فیلدها را تکمیل کنید");
      return;
    }

    onSave({ ...local });
  };

  if (!contact) return null;

  return (
    <div className={styles.container} onClick={onCancel}>
      <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
        <h3>ویرایش مخاطب</h3>
        <form onSubmit={handleSave}>
          <input
            name="name"
            value={local.name}
            onChange={handleChange}
            ref={inputRef}
            placeholder="نام"
          />
          <input
            name="lastname"
            value={local.lastname}
            onChange={handleChange}
            placeholder="نام خانوادگی"
          />
          <input
            name="email"
            value={local.email}
            onChange={handleChange}
            placeholder="ایمیل"
          />
          <input
            name="phone"
            value={local.phone}
            onChange={handleChange}
            placeholder="شماره تماس"
          />
          <div className={styles.actions}>
            <button type="submit">ذخیره</button>
            <button type="button" onClick={onCancel}>
              انصراف
            </button>
          </div>
          <div className={styles.errorBox}>
            {error && <p className={styles.error}>{error}</p>}
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;
