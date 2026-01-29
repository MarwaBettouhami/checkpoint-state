import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';

import Card from 'react-bootstrap/Card';
function ProfileCard({image,name,age,nationalite,show,setshow}) 
 { return  (
 


    <>
 <button onClick={()=>setshow(!show)}>show card</button>
  { show==true?

    <div className='cart'>

     

   <Card style={{ width: '250px', backgroundColor:'beige' }}>
      <Card.Img variant="top" src={image}   />
      <Card.Body>
        <Card.Title>   {name} 
  
</Card.Title>
        <Card.Text>
          I'am {age}
        </Card.Text>
        <p>I'am {nationalite}</p>
      </Card.Body>
    </Card>
   
    </div>:null}
     </>
  )
}

export default ProfileCard