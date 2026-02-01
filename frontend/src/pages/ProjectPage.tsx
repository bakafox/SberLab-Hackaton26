import type { FC } from 'react'
import type { AnyProject } from '@/types/projects'
import { IconDisclosureRightOutline, IconEditOutline, IconHierarchy, IconMailOpenOutline, IconPeopleGroupBigOutline, IconTelegramFill } from '@salutejs/plasma-icons'
import { Button, Divider } from '@salutejs/plasma-web'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ActivityCube from '@/components/ActivityCube'
import SkillChips from '@/components/SkillChips'
import { getMyUserData, getProjectById } from '@/placeholders'
import { stringToRGBA } from '@/utils'
import styles from './ProjectPage.module.css'

const ProjectPage: FC = () => {
    const params = useParams()
    const navigate = useNavigate()

    const [projectData, setProjectData] = useState<AnyProject | null>(null)
    const userdata = getMyUserData()

    useEffect(() => {
        const project = getProjectById(+(params.projectId || -1))

        console.log(project)

        if (!project) {
            navigate('/')
            return
        }

        setProjectData(project)
    }, [params.projectId, navigate])

    return (
        (projectData != null) && (
            <div className={styles['page-wrap']}>
                <header
                    className={styles.title}
                    style={{ background: `linear-gradient(
                    ${stringToRGBA(projectData.name, 0.7)}, ${stringToRGBA(projectData.name, 0.65)}
                )` }}
                >
                    <h1>{projectData.name}</h1>
                </header>

                {projectData?.activityMap && (
                    <div className={styles.twocol}>
                        <section className={styles.heatmap}>
                            <h2>Активность команды за 28 дней</h2>

                            <div className={styles['heatmap-inner']}>
                                {projectData.activityMap.map(
                                    (a, i) => (
                                        <ActivityCube
                                            key={`${a}_${i}`}
                                            offset={projectData.activityMap!.length - i} value={a}
                                            size="l"
                                        />
                                    ),
                                )}
                            </div>

                            <a href="#">Смотреть разбивку по каждому участнику команды</a>
                        </section>

                        <section className={styles.actions}>
                            <Button size="m" view="clear">
                                <IconPeopleGroupBigOutline />
                                <span>&nbsp;Участников: {projectData.members}</span>
                                <IconDisclosureRightOutline />
                            </Button>

                            {userdata.role !== 'student' && (
                                <>
                                    <Button size="m" view="clear">
                                        <IconMailOpenOutline />
                                        <span>&nbsp;Заявок: {projectData.requests ?? 0}</span>
                                        <IconDisclosureRightOutline />
                                    </Button>

                                    <Button size="m" view="clear">
                                        <IconEditOutline />
                                        <span>&nbsp;Редактировать</span>
                                    </Button>
                                </>
                            )}

                            <Divider />

                            {projectData.linkTG && (
                                <a href={projectData.linkTG} target="_blank">
                                    <Button size="m" view="clear">
                                        <IconTelegramFill />
                                        <span>&nbsp;Группа в Telegram</span>
                                    </Button>
                                </a>
                            )}

                            {projectData.linkGL && (
                                <a href={projectData.linkGL} target="_blank">
                                    <Button size="m" view="clear">
                                        <IconHierarchy />
                                        <span>&nbsp;Код на GitLab</span>
                                    </Button>
                                </a>
                            )}
                        </section>
                    </div>
                )}

                <Divider />

                <section className={styles.specs}>
                    <h3>Интересуют студенты со следующими навыками:</h3>
                    <div className={styles['specs-inner']}>
                        {projectData.specsNeeded.map(skill => (
                            <SkillChips
                                key={skill}
                                label={skill} selected={true} size="l"
                            />
                        ))}
                    </div>
                </section>

                <section className={styles.description}>
                    <h2>Описание проекта</h2>

                    <div dangerouslySetInnerHTML={{ __html: projectData.description }} />
                </section>
            </div>
        )
    )
}

export default ProjectPage
