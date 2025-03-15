import './login.css'
import {Input, notification} from 'antd';
import { UserOutlined,UnlockOutlined,EyeTwoTone,EyeInvisibleOutlined } from '@ant-design/icons';
import {useState} from "react";
import { runes } from 'runes2';
import {PasswordCheck} from "../../utils/verify";
import Box from "../../components/Box";

function Login(){
  const [userName,setUserName] = useState('')
  const [userNameCheck,ChangeUserNameCHeck] = useState(false)
  const [password,setPassword] = useState('')
  const [passwordCheck,ChangePasswordCHeck] = useState(false)
  const [api,contextHolder] = notification.useNotification();
  return (
    <Box width={500}
        height={500}
        row={'25% 55% 20%'}
        title={'登录'}
        info1={'忘记密码'}
        info2={'没有账号？'}
        info3={'立即注册'}
        url1={'/retrieve'}
        url3={'/register'}
        check={passwordCheck&&userNameCheck}
        data={{'name':userName,'password':password}}
        subBtn={'登录'}>
      {contextHolder}
      <div>
        <Input count={{
          show: true,
          max: 6,
          strategy: (txt) => runes(txt).length,
          exceedFormatter: (txt, { max }) => runes(txt).slice(0, max).join(''),
        }} onChange={(e)=>setUserName(e.target.value)} onBlur={()=>{
          ChangeUserNameCHeck(false)
          if (userName.trim()!==''){
            ChangeUserNameCHeck(true)
          }else{
            api['warning']({message:'用户名不能为空'})
          }
        }} className={'len'} size="large" prefix={<UserOutlined/>} placeholder="请输入用户名!"/>
      </div>
      <div>
        <Input.Password onChange={(e)=>setPassword(e.target.value)} onBlur={()=>{
          ChangePasswordCHeck(false)
          let state = PasswordCheck(password)
          switch (state){
            case 0:api['info']({message:'密码格式不正确', description:'密码长度需要六位以上，请重新输入'});break;
            case 1:api['warning']({message:'密码格式不正确', description:'密码包括至少1个大写字母，1个小写字母，1个数字，1个特殊字符，请重新输入'});break;
            case 2:ChangePasswordCHeck(true)}
        }} className={'len'} size="large" prefix={<UnlockOutlined/>} iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)} placeholder="请输入密码!"/>
      </div>
    </Box>
  )
}
export default Login