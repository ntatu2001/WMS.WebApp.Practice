import clsx from 'clsx';
import styles from './DropDownIcon.module.scss';

const DropDownIcon = ({className = "", children, style}) => {
    return <div className={clsx(styles.dropDownIcon, className)} style={style}>{children}</div>
};

export default DropDownIcon;