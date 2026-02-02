import type { FC } from 'react'
import type { RegisterData } from '@/types/auth'

import { Button, Note, Select, TextField } from '@salutejs/plasma-web'
import { Editor } from '@tinymce/tinymce-react'
import { useRef, useState } from 'react'
import SkillAddChip from '@/components/SkillAddChip'
import SkillChips from '@/components/SkillChips'
import { getSpecOptions, getTinyMceKey } from '@/placeholders'

const roleItems = [
    { value: 'student', label: 'Студент' },
    { value: 'curator', label: 'Куратор от Сбера' },
    { value: 'mentor', label: 'Ментор от Сбера' },
    { value: 'teacher', label: 'Сотрудник ВУЗа' },
    { value: 'hr', label: 'HR-специалист' },
    { value: 'admin', label: 'Администратор' },
    { value: 'sysadmin', label: 'Сис. администратор' },
]

const RegisterForm: FC<{
    onRegister: (rd: RegisterData) => void,
}> = ({ onRegister }) => {
    const editorApiKey = getTinyMceKey()
    const editorRef = useRef<any>(null)

    // Formik с этой библотекой нормально не работает!!! Я пытался
    // его завести порядка пары часов, и в итоге просто сдался.
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [firstname, setFirstname] = useState<string>('')
    const [surname, setSurname] = useState<string>('')
    const [lastname, setLastname] = useState<string>('')
    const [role, setRole] = useState<string>('')

    const [specs, setSpecs] = useState<Record<string, boolean>>(
        () => getSpecOptions().reduce((a, v) => (
            { ...a, [v]: false }
        ), {}),
    )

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

            <div style={{ display: 'flex', gap: 4 }}>
                <TextField
                    value={firstname} onChange={e => setFirstname(e.target.value)}
                    placeholder="Фамилия" size="m"
                />

                <TextField
                    value={surname} onChange={e => setSurname(e.target.value)}
                    placeholder="Имя" size="m"
                />

                <TextField
                    value={lastname} onChange={e => setLastname(e.target.value)}
                    placeholder="Отчество" size="m"
                />
            </div>

            <h3 style={{ textAlign: 'center', marginBottom: 0 }}>
                Данные ниже вы сможете изменить позднее
            </h3>

            <div>
                <span>
                    Биография, достижения:
                </span>

                <Editor
                    apiKey={editorApiKey}
                    onInit={(_event, editor) => editorRef.current = editor}
                    init={{
                        menubar: false,
                        plugins: ['link', 'image', 'preview', 'searchreplace', 'wordcount', 'code', 'media', 'table', 'lists'],
                        toolbar: 'bold italic fontsize fontfamily | alignleft aligncenter alignright alignjustify link image code',
                        content_style: 'body { font-family: Arial, sans-serif; font-size: 14px }',
                        height: 400,
                    }}
                />
            </div>

            <div>
                <span>
                    Выберите навыки и специальности, в которых вы имеете опыт:
                </span>

                {specs
                    ? (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 4px' }}>
                                {Object.keys(specs).map(v => (
                                    <SkillChips
                                        key={v} label={v} size="l"
                                        selected={specs[v]}
                                        onSelect={() => setSpecs({ ...specs, [v]: !specs[v] })}
                                    />
                                ))}

                                <SkillAddChip
                                    onAdded={newSpec => setSpecs({ ...specs, [newSpec]: true })}
                                />
                            </div>
                        )
                    : (
                            <h3>Получение популярных навыков, подождите…</h3>
                        )}

            </div>

            {
                Object.keys(specs).filter(v => specs[v]).length < 3 && (
                    <Note
                        view="warning"
                        text="Выберите не менее 3, чтобы продолжить."
                        size="s"
                    />
                )
            }

            <Select
                items={roleItems} value={role} onChange={e => setRole(e)}
                placeholder="[отладка] Выберите роль пользователя"
            />

            <Button
                stretch view="accent"
                disabled={(
                    !email.includes('@') || !email.includes('.') || password.length < 8
                    || !firstname || !surname || !role
                    || Object.keys(specs).filter(v => specs[v]).length < 3
                )}
                onClick={() => onRegister({
                    email,
                    password,
                    name: `${surname} ${firstname} ${lastname}`,
                    bio: editorRef.current.getContent(),
                    role,
                    specs: Object.keys(specs),
                })}
            >
                Зарегистрироваться
            </Button>
        </div>
    )
}

export default RegisterForm
