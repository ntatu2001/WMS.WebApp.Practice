import clsx from "clsx";
import styles from './Layout.module.scss';
import SideBar from "../SideBar/SideBar";
import { Outlet } from "react-router-dom";

const Layout = () => {
    return (
        <div className={styles.div}>
            <SideBar />
            <main className={styles.main}>
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;