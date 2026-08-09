import clsx from 'clsx';
import styles from './CreateButton.module.scss';

const CreateButton = ({className, onClick, children, style}) => {
    return <button className={clsx(styles.createButton, className)} onClick={onClick} style={style}>{children}</button>
};

export default CreateButton;