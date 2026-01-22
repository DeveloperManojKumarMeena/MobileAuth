import {getAuth , createUserWithEmailAndPassword} from 'firebase/auth'
import app from '../service/firebase'




function Authwithemail() {

    const auth = getAuth(app)

    const sineupuser = async()=>{
       await createUserWithEmailAndPassword(auth,"AnshBhai@meena.com","Ajjubhai@1123").then((value)=>console.log(value))
       
    }

  return (
    <div>
        <button onClick={sineupuser}>sinup user</button>
    </div>
  )
}

export default Authwithemail

