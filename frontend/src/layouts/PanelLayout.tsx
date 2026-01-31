import type { FC } from 'react'

import { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

import styles from './PanelLayout.module.css'

const Layout: FC = () => {
    const navigate = useNavigate()

    useEffect(() => {

    }, [])

    return (
        <div className={styles['layout-wrap']}>
            <header>
                Здесь будет header!
            </header>

            <main>
                <Outlet />
            </main>

            <footer>
                А вот тут — footer!
            </footer>
        </div>
    )
}

export default Layout
