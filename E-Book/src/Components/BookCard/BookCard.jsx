import FILLEDSTAR from '../../assets/FILLEDSTAR.png';
import UNFILLEDSTAR from '../../assets/UNFILLEDSTAR.png';
import FILLEDCHECKMARK from '../../assets/FILLEDCHECKMARK.png';
import UNFILLEDCHECKMARK from '../../assets/UNFILLEDCHECKMARK.png';
import {Link} from 'react-router';
import { asset, api } from '../../api.js';
import './BookCard.css';

export function BookCard({s,booksfav,setbooksfav,bookssaved,setbookssaved}){
    async function addfav(setA,name){
        if(!localStorage.getItem('token')) return alert('Please log in to use this feature.');
        try{
            await api.post(`/books/${name}/${s.id}`);
            setA(prev=>prev.some(b=>b.id===s.id)?prev:[...prev,s]);
        }catch{ alert('Could not save — please log in again.'); }
    }
    async function removefav(setA,name){
        if(!localStorage.getItem('token')) return alert('Please log in to use this feature.');
        try{
            await api.delete(`/books/${name}/${s.id}`);
            setA(prev=>prev.filter(b=>b.id!==s.id));
        }catch{ alert('Could not update.'); }
    }

    return(
        <div className="BookCard">
            <Link className="Link-To-Book" to={`/book/${s.id}`}>
                <img className="BookCard-Image" loading="lazy" src={asset(s.image)}/>
                <p className="bookcard-title">{s.title}</p>
            </Link>
            {!booksfav.some((book)=>{return(book.id===s.id)}) && <button onClick={()=>{addfav(setbooksfav,'favorites')}} className="BookCard-Button-Favorite">
                        <img title="Add to favorites!" className="BookCardFavorite" src={UNFILLEDSTAR}/>
            </button>}
            {booksfav.some((book)=>{return(book.id===s.id)}) && <button onClick={()=>{removefav(setbooksfav,'favorites')}} className="BookCard-Button-Favorite">
                        <img title="Remove from favorites!" className="BookCardFavorite" src={FILLEDSTAR}/>
            </button>}
            {bookssaved.some(b=>b.id===s.id) && <button onClick={()=>{removefav(setbookssaved,'saved')}} className="BookCard-Button-Saved">
                        <img title="Remove from savedbooks!" className="BookCardFavorite" src={FILLEDCHECKMARK}/>
            </button>}
            {!bookssaved.some(b=>b.id===s.id) && <button onClick={()=>{addfav(setbookssaved,'saved')}} className="BookCard-Button-Saved">
                        <img title="Add to savedbooks!" className="BookCardFavorite" src={UNFILLEDCHECKMARK}/>
            </button>}
            
        </div>
    )
}