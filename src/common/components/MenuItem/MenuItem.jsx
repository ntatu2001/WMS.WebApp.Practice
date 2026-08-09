import clsx from 'clsx';
import styles from './MenuItem.module.scss';
import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

const MenuItem = ({ children, to }) => {
    const currentLocation = useLocation();
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        const activeLink = location.pathname === to
                        || (to !== '/' && location.pathname.startsWith(to));

        setIsActive(activeLink);
    }, [location, to]);

    return (
        <Link to={to} className={styles.link, isActive ? styles.link_active : styles.link_inactive}>
            {children}
        </Link>
    );
};

export default MenuItem;