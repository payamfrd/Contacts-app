// CSS
import styles from "./SearchBox.module.css";

const SearchBox = ({ searchHandler, value }) => {
  return (
    <div className={styles.container}>
      <input
        type="text"
        placeholder="جستوجو مخاطبین ..."
        value={value}
        onChange={(e) => searchHandler(e.target.value)}
      />
      <div className={styles.constantBox}>
        {value ? (
          <button
            onClick={() => searchHandler("")}
            className={styles.deleteSearch}
          >
            ❌
          </button>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default SearchBox;
