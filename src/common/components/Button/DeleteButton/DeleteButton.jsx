import clsx from 'clsx';
import styles from './DeleteButton.module.scss';

const DeleteButton = ({className, onClick, children, style}) => {
    return <button className={clsx(styles.deleteButton, className)} onClick={onClick} style={style}>{children}</button>
};

export default DeleteButton;