import clsx from 'clsx';
import styles from './Header.module.scss';

const HeaderItem = ({className = "", children}) => {
    return <div className={clsx(styles.headerItem, className)}>{children}</div>
};

export default HeaderItem;