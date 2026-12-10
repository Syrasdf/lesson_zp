
import { useState } from 'react';
import { Button , Form , Card , Input , message} from 'antd';
import BrandLogo from '../components/BrandLogo.tsx';
import { useNavigate } from 'react-router-dom';

function LoginPages() {
  return (
    <div className="kh-login">
      <Card className="kh-login-card">
        <div className="kh-login-card-title">
          <BrandLogo size={40} />
          <h1>Knowledge Login</h1>
          <p>登录后使用文档、检索、问答与图谱</p>
        </div>
      </Card>
    </div>
  );
}

export default LoginPages;
