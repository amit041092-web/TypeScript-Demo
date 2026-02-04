import React from 'react'; 
interface ipros{
  id:string;
 title:string;
}  

let Heads:React.FC<ipros>=({id,title})=>{
 return (
    <div id="{id}"  title="{title}"> 
     <p>EventGlint is an event listing and ticketing platform for event managers and 
        organizers to list their events and for the audience to do online event registrations or 
        but event tickets. </p> 
  <p>The platform supports both free and paid events, meetups, conferences, workshops, and 
    online contests in any category. For free events, it is a free event ticketing platform. </p>
 <p>EventGlint offers multiple modules, such as ticketing, registration, rating and review, and
     feedback management for events. It also provides an event marketing and engagement module and many more. </p>
 <p>The platform also offers a unique and effective contest management system and club management software.
     This enables users to build and manage communities effectively.</p>
    </div>
  ); 
}

export default Heads;