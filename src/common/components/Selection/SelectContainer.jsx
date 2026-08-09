import React from "react";
import clsx from 'clsx';
import styles from './Selection.module.scss';

const SelectContainer = ({ children, className = "", style }) => {
    const selectedComponent = React.Children.toArray(children).find((child) => {
        return child && child.type && child.type.name == 'Select';
    });

    if (selectedComponent) {
        return <div className={clsx(styles.selectContainer, className)} style={style}>{selectedComponent}</div>
    }

    return <div className={clsx(styles.selectContainer, className)} style={style}>{children}</div>
};

export default SelectContainer;