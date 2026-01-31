import type { FC } from 'react'
import { Card, CardContent, TabItem, Tabs } from '@salutejs/plasma-web'
import { useState } from 'react'

import LoginForm from '@/forms/LoginForm'
import RegisterForm from '@/forms/RegisterForm'
import styles from './AuthPage.module.css'

const AuthPage: FC = () => {
    const [formView, setFormView] = useState<'login' | 'register'>('login')
    return (
        <div className={styles['layout-wrap']}>
            <Card orientation="vertical" className={styles['login-card']}>
                <CardContent orientation="vertical">
                    <Tabs view="filled" stretch size="xs">
                        <TabItem
                            view="secondary" size="s"
                            selected={formView === 'login'}
                            onClick={() => setFormView('login')}
                        >
                            Войти
                        </TabItem>
                        <TabItem
                            view="secondary" size="s"
                            selected={formView === 'register'}
                            onClick={() => setFormView('register')}
                        >
                            Зарегистрироваться
                        </TabItem>
                    </Tabs>

                    {formView === 'login'
                        ? (
                                <>
                                    <h2>Войдите в систему</h2>

                                    <LoginForm onLogin={console.log} />
                                </>
                            )
                        : (
                                <>
                                    <h2>Добро пожаловать!</h2>

                                    <RegisterForm onRegister={console.log} />
                                </>
                            )}
                </CardContent>
            </Card>
        </div>
    )
}

export default AuthPage
