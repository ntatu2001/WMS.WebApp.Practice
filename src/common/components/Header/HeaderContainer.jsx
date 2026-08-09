import clsx from 'clsx';
import styles from './Header.module.scss';

const HeaderContainer = ({className = "", children, style}) => {
    return <div className={clsx(styles.headerContainer, className)} style={style}>{children}</div>
};

export default HeaderContainer;