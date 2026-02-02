import type { FC } from 'react'
import type { UserData } from '@/types/users'

import { IconDoneCircleOutline } from '@salutejs/plasma-icons'
import { Button, Note, TextField } from '@salutejs/plasma-web'
import { Editor } from '@tinymce/tinymce-react'
import { useRef, useState } from 'react'
import SkillAddChip from '@/components/SkillAddChip'
import SkillChips from '@/components/SkillChips'
import { getSpecOptions, getTinyMceKey } from '@/placeholders'

const RegisterForm: FC<{
    userData: UserData,
    onSaved: (newUserData: UserData) => void,
}> = ({ userData, onSaved }) => {
    const editorApiKey = getTinyMceKey()
    const editorRef = useRef<any>(null)

    // Formik с этой библотекой нормально не работает!!! Я пытался
    // его завести порядка пары часов, и в итоге просто сдался.
    const [fullname, setFullname] = useState<string>(userData.name)
    const [specs, setSpecs] = useState<Record<string, boolean>>(
        () => getSpecOptions().reduce((a, v) => (
            { ...a, [v]: userData.specs.includes(v) }
        ), {}),
    )
    // null нужен, чтобы не отображать "Изменения сохранены", если они не сохранялись
    const [isUnchanged, setIsUnchanged] = useState<boolean | null>(null)

    return (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <TextField
                value={userData.email ?? '(недоступно)'} style={{ cursor: 'not-allowed' }}
                disabled size="m" helperText="Чтобы изменить e-mail, обратитесь к администрации."
            />

            <TextField
                value={fullname} onChange={(e) => {
                    setFullname(e.target.value)
                    setIsUnchanged(false)
                }}
                placeholder="Полное имя (Ф.И.О.)" size="m"
            />

            <div>
                <span>
                    Биография, достижения:
                </span>

                <Editor
                    apiKey={editorApiKey}
                    onInit={(_event, editor) => editorRef.current = editor}
                    initialValue={userData.bio ?? ''}
                    onChange={() => setIsUnchanged(false)}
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
                                        onSelect={() => {
                                            setSpecs({ ...specs, [v]: !specs[v] })
                                            setIsUnchanged(false)
                                        }}
                                    />
                                ))}

                                <SkillAddChip
                                    onAdded={(newSpec) => {
                                        setSpecs({ ...specs, [newSpec]: true })
                                        setIsUnchanged(false)
                                    }}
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

            { (isUnchanged === true) && (
                <Note
                    view="positive"
                    text={(
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <IconDoneCircleOutline size="s" />
                            Изменения профиля сохранены.
                        </div>
                    )}
                    size="s"
                />
            )}

            <Button
                stretch view="accent"
                disabled={(
                    !fullname || Object.keys(specs).filter(v => specs[v]).length < 3
                    || (isUnchanged !== false)
                )}
                onClick={() => {
                    onSaved({
                        ...userData,
                        name: fullname,
                        specs: Object.keys(specs),
                    })

                    setIsUnchanged(true)
                }}
            >
                Сохранить изменения
            </Button>
        </div>
    )
}

export default RegisterForm
