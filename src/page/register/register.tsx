import './register.css'
import '../login/login.css'
import Box from "../../components/Box";
import {Button, Input, notification} from "antd";
import {runes} from "runes2";
import {EyeInvisibleOutlined, EyeTwoTone, UnlockOutlined, UserOutlined,PhoneOutlined} from "@ant-design/icons";
import {useState} from "react";
import {PasswordCheck, PhoneCheck} from "../../utils/verify";
function register(){
  const [userName,setUserName] = useState('')
  const [userNameCheck,ChangeUserNameCHeck] = useState(false)
  const [password,setPassword] = useState('')
  const [passwordCheck,ChangePasswordCHeck] = useState(false)
  const [phone,setPhone] = useState('')
  const [phoneCheck,ChangePhoneCHeck] = useState(false)
  const [code,setCode] = useState('')
  const [codeCheck,ChangeCodeCHeck] = useState(false)
  const [api,contextHolder] = notification.useNotification();
  const [codeBtn,setBtn] = useState('')
  const [time,setTime] = useState(0)
  const [codes,setCodes] = useState('')
  return(
    <Box width={500}
        height={800}
        row={'20% 60% 20%'}
        title={'快速注册'}
        info1={'忘记密码'}
        info2={'已有账号？'}
        info3={'立即登录'}
        url1={'/retrieve'}
        url3={'/login'}
        check={passwordCheck&&userNameCheck&&phoneCheck&&codeCheck}
        data={{'name':userName,'password':password,'phone':phone}}
        subBtn={'立即注册'}>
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
        }} className={'len'} size="large" prefix={<UserOutlined/>} placeholder="请输入用户名"/>
      </div>
      <div>
        <Input onChange={(e)=>setPhone(e.target.value)} onBlur={()=>{
          ChangePhoneCHeck(false)
          let state = PhoneCheck(phone)
          switch (state){
            case 0:api['info']({message:'手机号格式不正确', description:'手机号码长度需要11位以上，请重新输入'});break;
            case 1:api['warning']({message:'手机号码格式不正确', description:'手机号码包括1,(3,4,5,6,7,8,9)开头的11位数字，请重新输入'});break;
            case 2:ChangePhoneCHeck(true)}
        }} className={'len'} size="large" prefix={<PhoneOutlined />} placeholder="请输入手机号"/>
      </div>
      <div>
          <Input count={{
            show: true,
            max: 6,
            strategy: (txt) => runes(txt).length,
            exceedFormatter: (txt, { max }) => runes(txt).slice(0, max).join(''),
          }} onChange={(e)=>setCode(e.target.value)} onBlur={()=>{
            ChangeCodeCHeck(false)
            if (code===codes){
              ChangeCodeCHeck(true)
            }else{
              api['warning']({message:'验证码错误'})
            }
          }} style={{width:200}} size="large" prefix={<UserOutlined/>} placeholder="请输入验证码"/>
        <Button disabled={!phoneCheck} size="large" onClick={()=>{
          setTime(30)
          setCodes((Math.random()*1000000).toFixed(0));
          setBtn(time+"秒")
          let intervalId = setInterval(()=>{
            setBtn(time+"秒")
            if (time!=0){
              setTime(time-1)
              console.log(time)
            }else{
              clearInterval(intervalId)
            }
          },1000)
          console.log(codes);

        }} style={{width:200,marginLeft:20}} type="primary">{(time==0)?'获取验证码':codeBtn}</Button>
      </div>
      <div>
        <Input.Password onChange={(e)=>setPassword(e.target.value)} onBlur={()=>{
          ChangePasswordCHeck(false)
          let state = PasswordCheck(password)
          switch (state){
            case 0:api['info']({message:'密码格式不正确', description:'密码长度需要六位以上，请重新输入'});break;
            case 1:api['warning']({message:'密码格式不正确', description:'密码包括至少1个大写字母，1个小写字母，1个数字，1个特殊字符，请重新输入'});break;
            case 2:ChangePasswordCHeck(true)}
        }} className={'len'} size="large" prefix={<UnlockOutlined/>} iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)} placeholder="请输入密码"/>
      </div>
    </Box>
  )
}
export default register