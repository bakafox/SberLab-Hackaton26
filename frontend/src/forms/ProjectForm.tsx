import type { FC } from 'react'
import type { ProjectEditable } from '@/types/projects'
import { Button, Card, CardContent, Note, Switch, TextArea, TextField } from '@salutejs/plasma-web'
import { useEffect, useState } from 'react'
import SkillChips from '@/components/SkillChips'
import { getSpecOptions } from '@/placeholders'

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
    const [projectData, setProjectData] = useState<ProjectEditable>({
        name: '',
        description: '',
        isArchived: false,
        isForDiploma: false,
        specsNeeded: [],
    })

    const [specs, setSpecs] = useState<Record<string, boolean>>({})

    useEffect(() => {
        if (initialProjectData) {
            setProjectData(initialProjectData)
        }
    }, [initialProjectData])

    useEffect(() => {
        setSpecs(getSpecOptions().reduce((a, v) => ({ ...a, [v]: false }), {}))
    }, [])

    return (
        <Card style={{ maxWidth: 720 }}>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <TextField
                    label="Название проекта" size="m"
                    value={projectData.name}
                    onChange={e =>
                        setProjectData({ ...projectData, name: e.target.value })}
                />

                <TextArea
                    rows={4} size="m"
                    value={projectData.description}
                    onChange={e =>
                        setProjectData({ ...projectData, description: e.target.value })}
                />

                <div>
                    <span>
                        Выберите языки и навыки, в специалистах по которым вы
                        заинтересованы на текущий момент:
                    </span>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {Object.keys(specs).map(v => (
                            <SkillChips
                                key={v} label={v} size="l"
                                selected={specs[v]}
                                onSelect={() => setSpecs({ ...specs, [v]: !specs[v] })}
                            />
                        ))}
                    </div>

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
                        onClick={() => onSubmit(projectData)}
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
