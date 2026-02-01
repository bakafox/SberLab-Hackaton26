import type { FC } from 'react'
import type { UserData } from '@/types/users'
import { Button, Note, TextField } from '@salutejs/plasma-web'
import { Editor } from '@tinymce/tinymce-react'
import { useEffect, useRef, useState } from 'react'
import SkillChips from '@/components/SkillChips'
import { getSpecOptions } from '@/placeholders'

const RegisterForm: FC<{
    userData: UserData,
    onSaved: () => void,
}> = ({ userData, onSaved }) => {
    const editorApiKey = import.meta.env.VITE_TINYMCE_KEY
    const editorRef = useRef<any>(null)

    // Formik с этой библотекой нормально не работает!!! Я пытался
    // его завести порядка пары часов, и в итоге просто сдался.
    const [fullname, setFullname] = useState<string>('')

    const [specs, setSpecs] = useState<Record<string, boolean>>({})

    useEffect(() => {
        setSpecs(
            getSpecOptions().reduce((a, v) => ({ ...a, [v]: userData.specs.includes(v) }), {}),
        )
        setFullname(userData.name)
    }, [])

    return (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <TextField
                value={fullname} onChange={e => setFullname(e.target.value)}
                placeholder="Ф.И.О." size="m"
            />

            <div>
                <span>Биография, достижения:</span>

                <Editor
                    apiKey={editorApiKey}
                    onInit={(_event, editor) => editorRef.current = editor}
                    initialValue={userData.bio ?? ''}
                    init={{
                        menubar: false,
                        plugins: [
                            'link',
                            'image',
                            'preview',
                            'searchreplace',
                            'wordcount',
                            'code',
                            'media',
                            'table',
                            'emoticons',
                            'lists',
                        ],
                        toolbar: 'bold italic fontsize fontfamily | alignleft aligncenter alignright alignjustify link image code',
                        content_style: 'body { font-family: Arial, sans-serif; font-size: 14px }',
                        height: 400,
                    }}
                />
            </div>

            <div>
                <span>
                    Выберите навыки и специальности, в которых у вас имеется опыт:
                </span>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 4px' }}>
                    {Object.keys(specs).map(v => (
                        <SkillChips
                            key={v} label={v} size="l"
                            selected={specs[v]}
                            onSelect={() => setSpecs({ ...specs, [v]: !specs[v] })}
                        />
                    ))}
                </div>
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

            <Button
                stretch view="accent"
                disabled={(
                    !fullname || Object.keys(specs).filter(v => specs[v]).length < 3
                )}
                onClick={() => onSaved()}
            >
                Сохранить изменения
            </Button>
        </div>
    )
}

export default RegisterForm
