import type { FC } from 'react'
import { plasma_web__light } from '@salutejs/plasma-themes'
import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { createGlobalStyle } from 'styled-components'

const AuthPage = lazy(() => import('./pages/AuthPage'))
// const ProjectPage = lazy(() => import('./pages/ProjectPage'))
// const HomePage = lazy(() => import('./pages/HomePage'))
// const ExplorePage = lazy(() => import('./pages/ExplorePage'))
// const BioEditPage = lazy(() => import('./pages/BioEditPage'))

const Theme = createGlobalStyle(plasma_web__light)

const App: FC = () => {
    return (
        <>
            <Theme />
            <Routes>
                <Route path="auth" element={<AuthPage />} />
                {/* <Route index element={<HomePage />} /> */}
                {/* <Route path="project/:projectId" element={<ProjectPage />} /> */}
                {/* <Route path="explore" element={<ExplorePage />} /> */}
                {/* <Route path="bio" element={<BioEditPage />} /> */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </>
    )
}

export default App
