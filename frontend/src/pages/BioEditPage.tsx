import type { FC } from 'react'
import { Card, CardContent } from '@salutejs/plasma-web'
import BioEditForm from '@/forms/BioEditForm'
import { getMyUserData } from '@/placeholders'
import styles from './BioEditPage.module.css'

const BioEditPage: FC = () => {
    const userdata = getMyUserData()

    return (
        <div className={styles['layout-wrap']}>
            <Card orientation="vertical" className={styles['login-card']}>
                <CardContent orientation="vertical">
                    <div>
                        <h2 style={{ textAlign: 'center' }}>Редактирование профиля</h2>

                        <BioEditForm userData={userdata} onSaved={console.log} />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

export default BioEditPage
