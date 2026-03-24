import React, { useState, useEffect, useRef } from 'react';
import './AddPostFrom.css';


const AddPostFrom = ({onAddPost}) => {
  const [ dogName, setdogName] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) =>{
    e.preventDefault();
    if(dogName && imageUrl && description){
      onAddPost({dogName, imageUrl, description});
      setdogName('');
      setImageUrl('');
      setDescription('');
    }
  }


  return(
    <form onSubmit={handleSubmit} className='add-post-form'>
      <h3>Novo poste🐕‍🦺</h3>


      <input 
        type="text" 
        placeholder="Nome do cachorro"
        value={dogName}
        onChange={(e) => setdogName(e.target.value)}
      />

       <input 
        type="text" 
        placeholder="Url da imagem"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />

      <textarea 
        type="text" 
        placeholder="Descrição"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type='submit'>Postar</button>
    </form>
  )
}

export default AddPostFrom;


