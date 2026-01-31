import type { FC } from 'react'
import type { ProjectFull } from '@/types/projects'
import { IconEditOutline } from '@salutejs/plasma-icons'
import { Card, CardContent, IconButton } from '@salutejs/plasma-web'
import { stringToRGBA } from '@/strToRGB'
import styles from './Cards.module.css'

interface Props {
    projectData: ProjectFull,
    isProjectOwner: boolean,
    onSelect: () => void,
    onEdit: () => void,
}

const ProjectCard: FC<Props> = ({
    projectData,
    isProjectOwner,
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
                className={styles['card-inner']}
                style={{ background: `linear-gradient(
                    ${stringToRGBA(projectData.name, 0.35)}, ${stringToRGBA(projectData.name, 0.65)}
                )` }}
                onClick={onSelect}
            >
                <header>
                    <h2>
                        {
                            projectData.name.length > 42
                                ? `${projectData.name.slice(0, 42)}…`
                                : projectData.name
                        }
                    </h2>

                    {
                        isProjectOwner && (
                            <IconButton
                                view="white" size="xs"
                                onClick={(e) => { e.stopPropagation(); onEdit() }}
                            >
                                <IconEditOutline size="xs" />
                            </IconButton>
                        )
                    }
                </header>

                <main>
                    {projectData.isArchived
                        ? (
                                <p>Этот проект архивирован и доступен только для чтения.</p>
                            )
                        : (
                                <b>ба бу бе)</b>
                            )}
                </main>
            </CardContent>
        </Card>
    )
}

export default ProjectCard
