import type { FC } from 'react'
import { Card, CardContent, TabItem, Tabs } from '@salutejs/plasma-web'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import LoginForm from '@/forms/LoginForm'
import RegisterForm from '@/forms/RegisterForm'
import styles from './AuthPage.module.css'

const AuthPage: FC = () => {
    const [formView, setFormView] = useState<'login' | 'register'>('login')
    const navigate = useNavigate()

    return (
        <div className={styles['layout-wrap']}>
            <Card orientation="vertical" className={styles['login-card']}>
                <CardContent orientation="vertical">
                    <div>
                        <Tabs view="filled" stretch size="xs">
                            <TabItem
                                view="secondary" size="s"
                                selected={formView === 'login'}
                                onClick={() => setFormView('login')}
                            >
                                Авторизация
                            </TabItem>
                            <TabItem
                                view="secondary" size="s"
                                selected={formView === 'register'}
                                onClick={() => setFormView('register')}
                            >
                                Регистрация
                            </TabItem>
                        </Tabs>

                        {formView === 'login'
                            ? (
                                    <>
                                        <h2 style={{ textAlign: 'center' }}>Войдите в систему</h2>

                                        <LoginForm onLogin={() => navigate('/')} />
                                    </>
                                )
                            : (
                                    <>
                                        <h2 style={{ textAlign: 'center' }}>Добро пожаловать!</h2>

                                        <RegisterForm onRegister={() => setFormView('login')} />
                                    </>
                                )}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

export default AuthPage
