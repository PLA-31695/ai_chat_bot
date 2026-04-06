import {signIn} from '../../../auth'
export async function GET(req:Request) {
    return  signIn('Guest',{redirect :true })
}