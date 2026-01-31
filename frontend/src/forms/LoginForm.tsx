import type { FC } from 'react'
import type { LoginData } from '@/types/auth'
import { Button, TextField } from '@salutejs/plasma-web'
import { useState } from 'react'

const LoginForm: FC<{
    onLogin: (ld: LoginData) => void,
}> = ({ onLogin }) => {
    // Formik с этой библотекой нормально не работает, я пытался его завести
    // порядка пары часов и в итоге просто сдался. Классный йуай кит чо...
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')

    return (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <TextField
                value={email} onChange={e => setEmail(e.target.value)}
                type="email" placeholder="Электронная почта" size="m"
            />

            <TextField
                value={password} onChange={e => setPassword(e.target.value)}
                type="password" placeholder="Пароль" size="m"
            />

            <Button
                stretch view="accent"
                disabled={(
                    !email.includes('@') || !email.includes('.') || password.length < 8
                )}
                onClick={() => onLogin({
                    email,
                    password,
                })}
            >
                Войти
            </Button>
        </div>
    )
}

export default LoginForm
