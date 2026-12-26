import { Link, useLocation } from 'react-router-dom'
import Success from './Popups/Success'



export default function Home() {
  const location = useLocation()
  const loginSuccess =
    typeof location.state === 'object' &&
    location.state !== null &&
    'loginSuccess' in location.state &&
    location.state.loginSuccess === true

  return (
    <>
      <Success
        key={location.key}
        props={{
          issuccess: loginSuccess,
          successMessage: 'Login successful!',
          backgroundColor: '#d4edda',
        }}
      />
    
      <div>
        <h1>Welcome to Ratna Store</h1>
      </div>
  
     
    </>
  )
}
