import React, { useState } from "react";
import './post.css';

const Post = ({post, onLike, onComment}) =>{
    const [commentText, setCommentText] = useState('');
    
    const handleCommentSubmit = (e) =>{
        e.preventDefault();
        if(commentText.trim()){
            onComment(post.id, commentText);
            setCommentText('');
        }
    }

    return(
        <div className="post">
            <div className="post-header">
                <h3>{post.dogName}</h3>
            </div>

            <img src={post.imageUrl} alt={post.dogName} />
            <div className="post-content">

                <p>{post.description}</p>
           <div className="postaction">

                <button onClick={() => onLike(post.id)} className="like-button">
                    Like({post.likes})
                </button>
            </div>


            <div className="section">
                <h4>Comments</h4>
                {post.comments.map((comment, index) => (
                    <p key={index} className="comment">
                        {comment}
                    </p>
                ))}

                <form onSubmit={handleCommentSubmit}>
                    <input 
                        type="text" 
                        placeholder="adicionar comentário"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                    />
                    <button type="submit">Post</button>
                </form>
                </div>
            </div>
        </div>

    )

}

export default Post;