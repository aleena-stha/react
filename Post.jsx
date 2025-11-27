import React, { use, useEffect, useState } from 'react'

const Post = () => {
   const[posts, setPosts]=useState([])  
    // array consist many so in usestate ([]) posts [] denotes array
    
    
   useEffect(()=>{

      fetch('https://jsonplaceholder.typicode.com/posts')

      .then(response => response.json())

      .then(data => setImages(data))
       .catch(error=>console.log(error));




    },[]);


    // fetch for basic inbuild api

  return (
    <div>
      <h1>Fake Posts</h1>
      {posts.length === 0 ?(
        <p> Loading posts...</p>
        
            
      ):(
   
    

    <ul>
      {}
      {posts.map(post =>
      
        (
         <li> {post.body}</li>
        )
      )}

     </ul>
      )}
     </div>
  )
}

export default Post