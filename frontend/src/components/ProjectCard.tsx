import type { FC } from 'react'
import type { ProjectFull } from '@/types/projects'
import { IconEditOutline, IconMailOpenOutline, IconPeopleGroupBigOutline } from '@salutejs/plasma-icons'
import { Card, CardContent, Divider, IconButton } from '@salutejs/plasma-web'
import { stringToRGBA } from '@/strToRGB'
import AcitivtyCube from './ActivityCube'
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
                className={styles['card-start']}
                style={{ background: `linear-gradient(
                    ${stringToRGBA(projectData.name, 0.35)}, ${stringToRGBA(projectData.name, 0.5)}
                )` }}
                onClick={onSelect}
            >
                <header>
                    <h2>
                        {
                            projectData.name.length > 26
                                ? `${projectData.name.slice(0, 26)}…`
                                : projectData.name
                        }
                    </h2>

                    {
                        isProjectOwner && (
                            <IconButton
                                view="white" size="xs" style={{ minWidth: 32 }}
                                onClick={(e) => { e.stopPropagation(); onEdit() }}
                            >
                                <IconEditOutline size="xs" />
                            </IconButton>
                        )
                    }
                </header>

                {
                    projectData.isForDiploma && (
                        <small>Дипломная работа</small>
                    )
                }
            </CardContent>

            <Divider />

            <CardContent
                orientation="vertical"
                className={styles['card-end']}
            >
                {
                    projectData.isArchived
                        ? (
                                <p>Этот проект архивирован и доступен только для чтения.</p>
                            )
                        : projectData.isPendingReq
                            ? (
                                    <p>
                                        Вы получите доступ к этому проекту, как только куратор
                                        Сбера обработает и примет вашу заявку.
                                    </p>
                                )
                            : (
                                    <>
                                        <b>Активность команды:</b>
                                        <section className={styles['card-activity__bar']}>
                                            {projectData.activityMap.slice(-7).map(
                                                (a, i) => (
                                                    <AcitivtyCube
                                                        key={`${a}_${i}`} offset={i} value={a}
                                                        size="lg"
                                                    />
                                                ),
                                            )}
                                        </section>

                                        {typeof projectData.requests === 'number'
                                            ? (
                                                    <section className={styles['card-activity__events']}>
                                                        <p>
                                                            <IconPeopleGroupBigOutline /> {projectData.members}
                                                        </p>

                                                        <p>
                                                            <IconMailOpenOutline /> {projectData.requests}
                                                        </p>
                                                    </section>
                                                )
                                            : (
                                                    <section className={styles['card-activity__events']}>
                                                        <p>
                                                            <IconPeopleGroupBigOutline />
                                                            Участников:
                                                            {' '}
                                                            {projectData.members}
                                                        </p>
                                                    </section>
                                                )}
                                    </>
                                )
                }
            </CardContent>
        </Card>
    )
}

export default ProjectCard
