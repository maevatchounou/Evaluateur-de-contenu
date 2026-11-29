
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state={
      likes:0,
      dislikes:0,
      handleLike:() => {
        this.setState((prevState) => ({
          likes: prevState.likes +1
        }));
      },
      handleDislike:() => {
        this.setState((prevState) => ({
          dislikes: prevState.dislikes +1
        }));
      }
    };
  }
  render() {
    return (
     <>
     <div className='content-rating'>
      <h1>PÈRE INCONNU de Pabé Mongo</h1>
      <p>Moi je viens de finir ce livre et je suis resté bloquée...</p>
      <p>C'est l'histoire de Ngo Ndzick, 16 ans, qui a grandi sans connaître son père.</p>
      <p>Moquée à l'école, rejetée par tout le monde, elle recherche juste à savoir D'OÙ ELLE VIENT.</p>
      <p>Et à la fin... elle revit exactement le même destin que ça mère.</p>
      <p>C'est triste, c'est vrai, mais c'est la réalité de beaucoup d'enfants au Cameroun.</p>
     </div>

     <div className='rating-buttons'>
      <button className='like-button' onClick={this.state.handleLike}>
        J'aime ({this.state.likes})
      </button>
      <button className='dislike-button' onClick={this.state.handleDislike}>
        Je n'aime pas ({this.state.dislikes})
      </button>
     </div>
     </>
    );
  }
}

export default ContentRating;
