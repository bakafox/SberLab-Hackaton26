import type { FC } from 'react'

import { IconChevronCircleLeftOutline, IconFilterFunnelOutline, IconLogout } from '@salutejs/plasma-icons'
import { Button } from '@salutejs/plasma-web'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'

import { getMyUserData } from '@/placeholders'
import styles from './PanelLayout.module.css'

const Layout: FC = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const userdata = getMyUserData()

    return (
        <div className={styles['layout-wrap']}>
            <header>
                {
                    !location.pathname.includes('projects')
                        ? (
                                <section className={styles['header-nav']}>
                                    <IconFilterFunnelOutline size="m" color="auto" className={styles.logo} />
                                    <h3>Лабораториум</h3>
                                </section>
                            )
                        : (
                                <section className={styles['header-nav']}>
                                    <Button view="clear" onClick={() => navigate(-1)} className={styles.back}>
                                        <IconChevronCircleLeftOutline size="m" color="auto" />
                                        <big>&nbsp;Назад</big>
                                    </Button>
                                </section>
                            )
                }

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
                    <p>{userdata.name.split(' ')[0]}</p>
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
