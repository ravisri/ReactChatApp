import BaseLayout from '@/layouts/BaseLayout'
import { Route, Routes } from 'react-router-dom'
import { authRoutePaths, protectedRoutePaths } from './routes'
import AppLayout from '@/layouts/AppLayout'
import RouteGuard from './route-guard'

const AppRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<RouteGuard requireAuth={false} />}>
            <Route element={<BaseLayout />}>
                {authRoutePaths.map(route => (
                    <Route key={route.path} path={route.path} element={route.element} />
                ))}
            </Route>
        </Route>
        <Route path="/" element={<RouteGuard requireAuth={true} />}>
            <Route element={<AppLayout />}>
                {protectedRoutePaths.map(route => (
                    <Route key={route.path} path={route.path} element={route.element} />
                ))}
            </Route>
        </Route>
    </Routes>
  )
}

export default AppRoutes