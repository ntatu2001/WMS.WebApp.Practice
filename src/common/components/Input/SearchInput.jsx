import clsx from 'clsx';
import styles from './SearchInput.module.scss';
import {AiOutlineSearch} from 'react-icons/ai';
import { useRef } from 'react';

const SearchInput = ({className="", placeholder, style}) => {
    const inputRef = useRef(null);

    const handleOnClick = () => {
        inputRef.current.focus();
    }

    return (
        <div className={clsx(styles.searchInput, className)}
             onClick={handleOnClick}
             style={styles.searchInput}>
            <AiOutlineSearch style={styles.icon} />
            <input placeholder={placeholder} style={styles.input} />
        </div>
    );
}

export default SearchInput;