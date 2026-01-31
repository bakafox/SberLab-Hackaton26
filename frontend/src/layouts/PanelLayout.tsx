import type { FC } from 'react'

import { IconFilterFunnelOutline, IconLogout } from '@salutejs/plasma-icons'
import { Button, LinkButton } from '@salutejs/plasma-web'

import { useEffect } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import styles from './PanelLayout.module.css'

const Layout: FC = () => {
    const navigate = useNavigate()

    return (
        <div className={styles['layout-wrap']}>
            <header>
                <section className={styles['header-nav']}>
                    <IconFilterFunnelOutline
                        size="m" style={{ transform: 'rotate(200deg)' }}
                    />
                    <h3>Лабораториум</h3>
                </section>

                <section className={styles['header-links']}>
                    <NavLink
                        to="/"
                        className={({ isActive }) => isActive ? 'header-link active' : 'header-link'}
                    >
                        Мои проекты
                    </NavLink>
                    <NavLink
                        to="/explore"
                        className={({ isActive }) => isActive ? 'header-link active' : 'header-link'}
                    >
                        Погружение
                    </NavLink>
                    <NavLink
                        to="/bio"
                        className={({ isActive }) => isActive ? 'header-link active' : 'header-link'}
                    >
                        Мой профиль
                    </NavLink>
                </section>

                <section className={styles['header-nav']}>
                    <p>Владимир</p>
                    <Button
                        size="s" view="clear" onClick={() => navigate('/auth')}
                    >
                        <IconLogout /> Выйти
                    </Button>
                </section>
            </header>

            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default Layout
