import clsx from 'clsx';
import styles from './ActionButton.module.scss';

const ActionButton = ({className, onClick, children, style}) => {
    return <button className={clsx(styles.actionButton, className)} onClick={onClick} style={style}>{children}</button>
};

export default ActionButton;