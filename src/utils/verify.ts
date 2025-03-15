export function PasswordCheck(value:String):number{
  const reg = new RegExp('[A-Z]*[a-z]*[0-9]*\\.*\\**')
  if (value.length<6){
    return 0
  }else{
    return value.match(reg)?2:1
  }
}
export function PhoneCheck(value:String):number{
  const reg = new RegExp('1[3456789][0-9]{9}')
  if (value.length<11){
    return 0
  }else{
    return value.match(reg)?2:1
  }
}