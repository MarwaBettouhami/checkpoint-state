
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import ProfileCard from './components/ProfileCard';

function App(){
  const [image, setimage] = useState("https://scontent.fnbe1-2.fna.fbcdn.net/v/t39.30808-6/459801582_2437482456455973_7531299965598317521_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=yIl0_CBGeJAQ7kNvwH6fL-V&_nc_oc=AdnR-oSzp0tacNwpifmzCxAOAd0ZqnaL1gxeSUPvzTO1pF2zgNi8Im1KVUsRZ7Yqd98&_nc_zt=23&_nc_ht=scontent.fnbe1-2.fna&_nc_gid=78WIdutct7iImmufY8ky0w&oh=00_Afps5-xOkm5wF81z58li62bOzo4S77ee0WJaEHEIDj-Kcw&oe=69811F25")
const [name, setname] = useState("MarwaBettouhami")
const [age, setage] = useState(36)
const [nationalite, setnationalite] = useState("Tunisian")
const [show, setshow] = useState(false)
  return (
     <div>
    
   <ProfileCard image={image} name={name} age={age} nationalite={nationalite} show={show} setshow={setshow}/>
    
   
</div>




  )
}

export default App;
