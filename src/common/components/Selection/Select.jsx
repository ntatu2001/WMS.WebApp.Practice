import React from 'react';
import clsx from 'clsx';
import styles from './Selection.module.scss';
import ReactSelect from 'react-select';

const Select = ({ children, style, value, className = "", onChange, placeHolder, ...props}) => {
    const options = [];
    let defaultOption = null;

    React.Children.forEach(children, (child) => {
        if (child && child.type == 'option') {
            const option = {
                value: child.props.value,
                label: child.props.children,
                isDisabled: child.props.disabled 
            };

            options.push(option);
            if (value === child.props.value) {
                defaultOption = option;
            }
        }
    });

    const handleOnChange = (selectedOption) => {
        if (onChange) {
            onChange({ target: { value: selectedOption ? selectedOption.value : '' }});
        }
    };

    const customStyles = {
        menu: (provided) => ({
            ...provided,
            marginTop: '4px', // Ensures dropdown appears below
            zIndex: 9999
        }),
        control: (provided) => ({
            ...provided,
            minHeight: '36px',
            borderRadius: '6px',
            border: '1px solid #767676',
            ...(style || {}) // Apply any custom style passed as prop
        }),
        placeHolder: (provided) => ({
            ...provided,
            color: '#767676'
        })
    };

    let selectedPlaceHolder = placeHolder;
    if (!selectedPlaceHolder) {
        React.Children.forEach(children, (child) => {
            if (child && child.type == 'option' && child.props.disabled && child.props.selected) {
                selectedPlaceHolder = child.props.children;
            }
        })
    }

    return (
        <ReactSelect
            className={clsx(styles.reactSelect, className)}
            styles={customStyles}
            options={options}
            value={defaultOption}
            onChange={handleOnChange}
            placeholder={selectedPlaceHolder}
            menuPlacement='bottom'
            menuPosition='fixed'
            isSearchable={false}
            isClearable={false}
            {...props}
        />
    )
};

export default Select;