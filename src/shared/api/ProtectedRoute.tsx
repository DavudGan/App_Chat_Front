import { Navigate } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import  authStore  from '@/stores/auth.store';

type Props = {
 children: React.ReactNode
}

const ProtectedRoute = observer(
 ({children}:Props) => {

   if(!authStore.user){
     return (
       <Navigate
         to='/login'
         replace
       />
     );
   }

   return children;
 }
)

export default ProtectedRoute;