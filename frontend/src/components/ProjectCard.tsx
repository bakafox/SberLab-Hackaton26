import type { FC } from 'react'
import type { ProjectPublic } from '@/types/projects'
import { IconEditOutline } from '@salutejs/plasma-icons'
import { Card, CardContent, Divider, IconButton } from '@salutejs/plasma-web'
import { stringToRGBA } from '@/strToRGB'
import styles from './ProjectCard.module.css'
import SkillChips from './SkillChips'

interface Props {
    projectData: ProjectPublic,
    isEditable: boolean,
    onSelect: () => void,
    onEdit: () => void,
}

function getActivityStatus(activity: number): string {
    return activity === 0.0
        ? 'Проект только стартовал!'
        : activity < 0.2
            ? 'Вероятно, заброшено.'
            : activity < 0.4
                ? 'Малоактивный проект'
                : activity < 0.6
                    ? 'Перспективный проект'
                    : activity < 0.8
                        ? 'Активный проект'
                        : 'Очень активый проект!'
}

const ProjectCard: FC<Props> = ({
    projectData,
    isEditable,
    onSelect,
    onEdit,
}) => {
    return (
        <Card
            tabIndex={0} orientation="vertical"
            className={styles['card-outer']}
        >
            <CardContent
                orientation="vertical"
                className={styles['card-start']}
                style={{ background: `linear-gradient(
                    ${stringToRGBA(projectData.name, 0.35)}, ${stringToRGBA(projectData.name, 0.5)}
                )` }}
                onClick={onSelect}
            >
                <header>
                    <h2>{projectData.name}</h2>
                    {
                        isEditable && (
                            <IconButton
                                view="white" size="xs"
                                onClick={(e) => { e.stopPropagation(); onEdit() }}
                            >
                                <IconEditOutline size="xs" />
                            </IconButton>
                        )
                    }
                </header>

                <small>
                    {
                        projectData.description.length > 100
                            ? `${projectData.description.slice(0, 100)}…`
                            : projectData.description
                    }
                </small>

                <div>
                    <small>Мы&nbsp;ищем:</small>
                    {projectData.specsNeeded.map(skill => (
                        <SkillChips
                            key={skill} label={skill} selected={true}
                        />
                    ))}
                </div>
            </CardContent>

            <Divider />

            <CardContent
                orientation="vertical"
                className={styles['card-end']}
            >
                {projectData.requests && (
                    <p>Заявок: {projectData.requests}</p>
                )}

                {projectData.isArchived && (<p>Проект в архиве и доступен только для чтения</p>)}

                {!projectData.isArchived && projectData.activity && (
                    <i>
                        {getActivityStatus(projectData.activity)}
                        {

                        }
                    </i>
                )}

                {projectData.isForDiploma && (<b>Дипломная работа</b>)}

                {projectData.isPendingReq && (<b>Ожидание принятия заявки…</b>)}
            </CardContent>
        </Card>
    )
}

export default ProjectCard
