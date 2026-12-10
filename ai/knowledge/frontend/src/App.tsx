// 后台应用布局
// 侧边栏 + 顶部栏 + 主内容区的经典三栏布局
import type { ReactNode } from 'react'
import AppLayout from './layouts/AppLayout'
import LoginPages from './pages/LoginPages'
import { useAuth } from './hooks/useAuth'
import { Navigate, Routes, Route } from 'react-router-dom'
// 路由守卫组件
function Guard({ children }: { children: ReactNode }) {
  // hooks
  const user = useAuth();
  if (!user) {
    // replace 替换当前浏览器历史记录，不新增一条历史
    // 规避返回按钮再次回到受保护路由，反复跳转
    return <Navigate to="/login" replace />
  }
  return children
}


function App() {
  return (
      <Routes>
        <Route path="/login" element={<LoginPages />} />
        <Route path="/" element={
          <Guard>
            <AppLayout />
          </Guard>
        }
      > 
      </Route>
      </Routes>
  )
}

export default App
