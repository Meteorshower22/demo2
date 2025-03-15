import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {RouterProvider} from "react-router";
import router from "./router/router";
import {ConfigProvider, Space} from "antd";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
        },
      }}
    >
      <Space>
        <RouterProvider router={router}/>
      </Space>
    </ConfigProvider>
  </StrictMode>
)
