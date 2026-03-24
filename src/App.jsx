import React, { useState, useEffect, useRef } from 'react';
import Header  from './header';
import AddPostFrom  from './AddPostFrom';
import  Post from './post';
import './App.css'; 

const  InstaDog = () =>{
    const [posts, setPosts] = useState([
        {
            id:1,
            dogName: "princeso",
            imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSvJ7oyGcMRMbMtkr3uAVtTmtw4vBVpTOyQg&s",
            description: "Este é o princeso!",
            likes: 1000,
            comments: ['que fofinho!']
        },

        {
            id:2,
            dogName: "malame-amarelo",
            imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyT3dNTqeGa5rZkqT3oy-bm-TjnhYTdv49Tw&s",
            description: "Este é o malame-amarelo!",
            likes: 1000,
            comments: ['que fofinho!']
        }

    ]);

    const addPost = (newPost) =>{
        setPosts([...posts, {...newPost, id: posts.length + 1, likes: 0, comments: []}]);
    }

    const addLike = (postId) => {
        setPosts(posts.map(post => 
            post.id === postId ? {...post, likes: post.likes + 1} : post
        ));
    }

    const addComment = (postId, comment) => {
        setPosts(posts.map(post => 
            post.id === postId ? {...post, comments: [...post.comments, comment]} : post
        ));
    }

    return(
        <div className="app">
            <Header/>
            <AddPostFrom onAddPost={addPost}/>
            {posts.map(post => (
                <Post 
                    key={post.id} 
                    post={post} 
                    onLike={addLike}
                    onComment={addComment}

                />
            ))}
        </div>
    )

}

export default InstaDog;