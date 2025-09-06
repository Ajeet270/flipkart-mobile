import './Mobile.css'

function Mobile(props) {
  return (
   <>
   <div id="main">
<div id="child1">
   <img src={props.image} />
   </div>
   <div id='child2'>
   <h2>{props.name}</h2>
   <p>{props.f1}</p>
   <p>{props.f2}</p>
   <p>{props.f3}</p>
   <p>{props.f4}</p>
   <p>{props.f5}</p>
   </div>
   <div id='child3'> 
    <h1>{props.price}</h1>
    <strike>{props.old}</strike>
   </div>
   </div>
   
   
   </>
  )
}

export default Mobile