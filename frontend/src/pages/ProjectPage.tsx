/* eslint-disable no-alert */
import type { FC } from 'react'
import type { AnyProject, ProjectEditable } from '@/types/projects'

import { IconDisclosureRightOutline, IconEditOutline, IconHierarchy, IconLink, IconMailOpenOutline, IconPeopleGroupBigOutline, IconTelegramFill } from '@salutejs/plasma-icons'
import { Button, Divider, ModalBase, PopupBaseProvider } from '@salutejs/plasma-web'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ActivityCube from '@/components/ActivityCube'
import SkillChips from '@/components/SkillChips'
import ProjectForm from '@/forms/ProjectForm'
import { getMyUserData, getProjectById } from '@/placeholders'
import { stringToRGBA } from '@/utils'
import styles from './ProjectPage.module.css'

type ModalStatus = 'edit' | 'request' | 'none'

const ProjectPage: FC = () => {
    const params = useParams()
    const navigate = useNavigate()
    const userdata = getMyUserData()

    const [projectData, setProjectData] = useState<AnyProject | null>(null)

    const [modalStatus, setModalStatus] = useState<ModalStatus>('none')
    const [reqState, setReqState] = useState<number>(0)

    useEffect(() => {
        const project = getProjectById(+(params.projectId || -1))

        if (!project) {
            navigate('/')
            return
        }

        setProjectData(project)
    }, [params.projectId, navigate])

    return (
        <PopupBaseProvider>
            { (projectData != null) && (
                <div className={styles['page-wrap']}>
                    <header
                        className={styles.title}
                        style={{ background: `linear-gradient(
                        ${stringToRGBA(projectData.name, 0.7)}, ${stringToRGBA(projectData.name, 0.65)}
                    )` }}
                    >
                        <h1>{projectData.name}</h1>

                        {projectData?.activity
                            ? (
                                    (projectData?.isPendingReq || (reqState === 2))
                                        ? (
                                                <Button
                                                    view="black" disabled
                                                >
                                                    Заявка отправлена
                                                </Button>
                                            )
                                        : (
                                                <Button
                                                    view="black"
                                                    onClick={() => setModalStatus('request')}
                                                >
                                                    Оставить заявку
                                                </Button>
                                            )
                                )
                            : (
                                    <Button
                                        view="white"
                                        style={{ cursor: 'not-allowed' }}
                                    >
                                        Вы участвуете
                                    </Button>
                                )}
                    </header>

                    {projectData?.activityMap && (
                        <div className={styles.twocol}>
                            <section className={styles.heatmap}>
                                <h2>Активность команды за 28 дней</h2>

                                <small>
                                    Информация за сегодняшее число (ячейка справа внизу) может быть
                                    неполной, поскольку она обновляется в течение дня.
                                </small>

                                <div className={styles['heatmap-inner']}>
                                    {projectData.activityMap.map(
                                        (a, i) => (
                                            <ActivityCube
                                                key={`${a}_${i}`}
                                                offset={projectData.activityMap!.length - i - 1} value={a}
                                                size="l"
                                            />
                                        ),
                                    )}
                                </div>

                                <a
                                    href="#" onClick={() => alert('Пока заглушка, но однажды всё будет!')}
                                >
                                    Смотреть разбивку по каждому участнику команды
                                </a>
                            </section>

                            <section className={styles.actions}>
                                <Button
                                    size="m" view="clear"
                                    onClick={() => alert('Пока заглушка, но однажды всё будет!')}
                                >
                                    <IconPeopleGroupBigOutline />
                                    <span>&nbsp;Участников: {projectData.members}</span>
                                    <IconDisclosureRightOutline />
                                </Button>

                                {userdata.role !== 'student' && (
                                    <>
                                        <Button
                                            size="m" view="clear"
                                            onClick={() => alert('Пока заглушка, но однажды всё будет!')}
                                        >
                                            <IconMailOpenOutline />
                                            <span>&nbsp;Заявок: {projectData.requests ?? 0}</span>
                                            <IconDisclosureRightOutline />
                                        </Button>

                                        <Button
                                            size="m" view="clear"
                                            onClick={() => setModalStatus('edit')}
                                        >
                                            <IconEditOutline />
                                            <span>&nbsp;Редактировать…</span>
                                        </Button>
                                    </>
                                )}

                                <Divider />

                                {projectData?.linkTG && (
                                    <a href={projectData.linkTG} target="_blank">
                                        <Button size="m" view="clear">
                                            <IconTelegramFill />
                                            <span>&nbsp;Группа в Telegram</span>
                                        </Button>
                                    </a>
                                )}

                                {projectData?.linkGL && (
                                    <a href={projectData.linkGL} target="_blank">
                                        <Button size="m" view="clear">
                                            <IconHierarchy />
                                            <span>&nbsp;Код на GitLab</span>
                                        </Button>
                                    </a>
                                )}

                                {(projectData?.linksEtc?.length ?? -1) > 0 && (
                                    projectData.linksEtc!.map(l => (
                                        <a key={l} href={l} target="_blank">
                                            <Button size="m" view="clear">
                                                <IconLink />
                                                <span>
                                                &nbsp;{l.split('//').at(-1)?.split('/')[0]}
                                                </span>
                                            </Button>
                                        </a>
                                    ))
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
            )}

            <ModalBase
                hasClose={false}
                closeOnEsc={false}
                closeOnOverlayClick={false}
                onClose={() => setModalStatus('none')}
                opened={modalStatus !== 'none'}
                placement="center"
                hasBody
                style={{ maxHeight: '100vh', overflow: 'auto' }}
            >
                {modalStatus === 'request' && (
                    (reqState === 0)
                        ? (
                                <div className={styles['request-form']}>
                                    <h2>Хотите поработать над проектом?</h2>

                                    <p>
                                        Срок рассмотрения вашей заявки на учачтие может
                                        занять до нескольких дней. Вы увидите ответ на сайте.
                                    </p>

                                    <div>
                                        <Button
                                            stretch
                                            onClick={() => { setModalStatus('none'); setReqState(0) }}
                                        >
                                            Назад
                                        </Button>

                                        <Button
                                            view="accent" stretch
                                            onClick={() => { setReqState(1) }}
                                        >
                                            Оставить заявку
                                        </Button>
                                    </div>
                                </div>
                            )
                        : (
                                <div className={styles['request-form']}>
                                    <h1>Заявка отправлена!</h1>

                                    <p>
                                        Кураторы этого проекта внимательно изучат ваше портфолио
                                        и на основе него решат, подойдёт ли он вам, и требуются
                                        ли ещё студенты с указанными вами навыками.
                                    </p>

                                    <div>
                                        <Button
                                            view="accent" stretch
                                            onClick={() => { setModalStatus('none'); setReqState(2) }}
                                        >
                                            Здорово!
                                        </Button>
                                    </div>
                                </div>
                            )
                )}
                {modalStatus === 'edit' && (
                    <ProjectForm
                        initialProjectData={projectData as ProjectEditable}
                        submitLabel="Сохранить"
                        onCancel={() => setModalStatus('none')}
                        onSubmit={console.log}
                    />
                )}
            </ModalBase>
        </PopupBaseProvider>
    )
}

export default ProjectPage
