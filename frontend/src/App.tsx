import { createGlobalStyle } from 'styled-components'
import { Button, BodyL } from '@salutejs/plasma-web'
import { plasma_web__light } from '@salutejs/plasma-themes'

const Theme = createGlobalStyle(plasma_web__light)

// https://plasma.sberdevices.ru/web/
const App = () => {
    return (
        <>
            <Theme />
            <BodyL>Hello world</BodyL>
            <Button text="This is themed button" />
        </>
    )
}

export default App
