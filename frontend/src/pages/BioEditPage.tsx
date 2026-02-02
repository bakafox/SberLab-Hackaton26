import type { FC } from 'react'
import type { UserData } from '@/types/users'

import { Card, CardContent } from '@salutejs/plasma-web'
import { useState } from 'react'
import BioEditForm from '@/forms/BioEditForm'
import { getMyUserData } from '@/placeholders'
import styles from './BioEditPage.module.css'

const BioEditPage: FC = () => {
    const [userData, setUserData] = useState<UserData>(() => getMyUserData())

    return (
        <div className={styles['layout-wrap']}>
            <Card orientation="vertical" className={styles['login-card']}>
                <CardContent orientation="vertical">
                    <div>
                        <h2 style={{ textAlign: 'center' }}>Редактирование профиля</h2>

                        <BioEditForm
                            userData={userData} onSaved={() => setUserData(userData)}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

export default BioEditPage
