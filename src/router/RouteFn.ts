import {useNavigate} from "react-router";
const navigate = useNavigate()
export function ToRegister (){
  navigate('/register')
}
export function ToRetrieve (){
  navigate('/retrieve')
}
export function ToLogin (){
  navigate('/login')
}