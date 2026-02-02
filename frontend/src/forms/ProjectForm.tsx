import type { FC } from 'react'
import type { ProjectEditable } from '@/types/projects'

import { Button, Card, CardContent, Note, Switch, TextArea, TextField } from '@salutejs/plasma-web'
import { Editor } from '@tinymce/tinymce-react'
import { useEffect, useRef, useState } from 'react'
import SkillAddChip from '@/components/SkillAddChip'
import SkillChips from '@/components/SkillChips'
import { getSpecOptions, getTinyMceKey } from '@/placeholders'

interface Props {
    initialProjectData?: ProjectEditable,
    submitLabel: string,
    onSubmit: (value: ProjectEditable) => void,
    onCancel: () => void,
}

export const ProjectForm: FC<Props> = ({
    initialProjectData,
    submitLabel,
    onSubmit,
    onCancel,
}) => {
    const editorApiKey = getTinyMceKey()
    const editorRef = useRef<any>(null)

    const [projectData, setProjectData] = useState<ProjectEditable>({
        name: '',
        description: '',
        isArchived: false,
        isForDiploma: false,
        specsNeeded: [],
        linkTG: '',
        linkGL: '',
        linksEtc: [],
    })

    const [specs, setSpecs] = useState<Record<string, boolean>>(
        () => getSpecOptions().reduce((a, v) => (
            { ...a, [v]: projectData.specsNeeded.includes(v) }
        ), {}),
    )
    const [links, setLinks] = useState<string>('')

    useEffect(() => {
        if (initialProjectData) {
            setProjectData(initialProjectData)
        }
    }, [initialProjectData])

    return (
        <Card style={{ minWidth: 480, maxWidth: 720 }}>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <TextField
                    label="Название проекта" size="m"
                    value={projectData.name}
                    onChange={e =>
                        setProjectData({ ...projectData, name: e.target.value })}
                />

                <span>Описание проекта:</span>

                <Editor
                    apiKey={editorApiKey}
                    onInit={(_event, editor) => editorRef.current = editor}
                    initialValue={projectData.description ?? ''}
                    init={{
                        menubar: false,
                        plugins: ['link', 'image', 'preview', 'searchreplace', 'wordcount', 'code', 'media', 'table', 'lists'],
                        toolbar: 'bold italic fontsize fontfamily | alignleft aligncenter alignright alignjustify link image code',
                        content_style: 'body { font-family: Arial, sans-serif; font-size: 14px }',
                        height: 400,
                    }}
                />

                <div>
                    <span>
                        Выберите языки и навыки, в специалистах по которым вы
                        заинтересованы на текущий момент:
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

                    <small>
                        Это не повлияет на текущих участников с другими навыками.
                    </small>
                </div>

                {
                    Object.keys(specs).filter(v => specs[v]).length < 1 && (
                        <Note
                            view="warning"
                            text="Проект не будет отображаться в рекомендациях, если
                            на текущий момент вам не требуются никакие специалисты."
                            size="s"
                        />
                    )
                }

                <h3 style={{ textAlign: 'center' }}>Дополнительные настройки</h3>

                <TextField
                    label="Ссылка на группу Telegram" size="m"
                    value={projectData.linkTG}
                    onChange={e =>
                        setProjectData({ ...projectData, linkTG: e.target.value })}
                />

                <TextField
                    label="Ссылка на проект GitLab" size="m"
                    value={projectData.linkGL}
                    onChange={e =>
                        setProjectData({ ...projectData, linkGL: e.target.value })}
                />

                <span>Другие ссылки (по 1 на строку):</span>

                <TextArea
                    rows={4} size="m"
                    value={links}
                    onChange={e => setLinks(e.target.value)}
                />

                <Switch
                    label="Подходит для диплома"
                    checked={projectData.isForDiploma}
                    onChange={
                        e => setProjectData({ ...projectData, isForDiploma: e.target.checked })
                    }
                />

                <Switch
                    label="Архивный проект"
                    checked={projectData.isArchived}
                    onChange={
                        e => setProjectData({ ...projectData, isArchived: e.target.checked })
                    }
                />

                <div style={{ display: 'flex', gap: 12 }}>
                    <Button
                        view="default" size="m" stretch
                        onClick={() => onCancel()}
                    >
                        Отмена
                    </Button>

                    <Button
                        view="accent" size="m" stretch
                        onClick={() => onSubmit({
                            ...projectData,
                            description: editorRef.current.getContent(),
                            linksEtc: links.split('\n').filter(l => l.trim().length > 3),
                        })}
                        disabled={
                            !projectData.name || !projectData.description
                            || Object.keys(specs).filter(v => specs[v]).length < 3
                        }
                    >
                        {submitLabel}
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}

export default ProjectForm
