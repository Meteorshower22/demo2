import './Box.css'
import {Link} from "react-router";
import {Button, notification} from "antd";
function box(props:any){
  const {children,width,height,row,title,info1,info2,info3,url1,url3,check,data,subBtn} = props
  const [api,contextHolder] = notification.useNotification();
  return(
    <div className={'box'} style={{width:width,height:height,gridTemplateRows:row}}>
      <div className={'title'}>
        {contextHolder}
        {title}
      </div>
      <div className={'form'}>
        {children}
        <div>
          <Button onClick={()=>{
            if (check){
              localStorage.setItem("user_"+data.name===undefined?data.phone:data.name,JSON.stringify(data))
              api['info']({message:'提交成功', description:'已将'+"user_"+data.phone+'用户的信息存储至localStorage'})
            }else{
              api['info']({message:'验证未通过', description:'请检查表单的格式要求后重新提交'})
            }
          }} className={'len mid'} size="large" type="primary">{subBtn}</Button>
        </div>
      </div>
      <div className={'footer'}>
        <div className={'click'}><Link to={url1}>{info1}</Link></div>
        <div>{info2}<span className={'click'}><Link to={url3}>{info3}</Link></span></div>
      </div>
    </div>
  )
}
export default box